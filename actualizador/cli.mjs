#!/usr/bin/env node
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { createInterface } from 'node:readline/promises';
import { agents, catalog, directory, readJSON, writeJSON, sync } from './sync.mjs';
import { timer } from './timer.mjs';

const script = fileURLToPath(import.meta.url);
const choices = new Map([['codex',['codex']], ['claude',['claude']], ['ambos',['codex','claude']]]);
const usage = 'npx CarlosPinto91/EpiSkills [codex|claude|ambos|estado|actualizar|desactivar]';
const weekly = 'jueves a las 11:00 (hora local)';

export function plan(project, home = os.homedir()) {
  project = fs.realpathSync(project);
  const label = 'EpiSkills-' + createHash('sha256').update(JSON.stringify([home, project])).digest('hex').slice(0,20);
  const folder = path.join(home, '.episkills', label);
  return { label, folder, project, home, node: process.execPath,
    entry: path.join(folder, 'cli.mjs'), platform: process.platform,
    uid: process.getuid?.(), xdg: process.env.XDG_CONFIG_HOME };
}

async function select(value) {
  if (!value && process.stdin.isTTY) {
    const io = createInterface({ input: process.stdin, output: process.stdout });
    try {
      console.log('EpiSkills instalará todas las skills en este proyecto y las revisará los ' + weekly + '.');
      const input = await io.question('1. Codex   2. Claude Code   3. Ambos   (Enter para cancelar) > ');
      if (!input.trim()) return null;
      value = ({1:'codex', 2:'claude', 3:'ambos'})[input.trim()] ?? input.trim();
    } finally { io.close(); }
  }
  if (value === 'claude-code') value = 'claude';
  if (!choices.has(value)) throw Error('Elige codex, claude o ambos. ' + usage);
  return choices.get(value);
}

function printReport(report) {
  if (!report) return;
  console.log('Última revisión: ' + report.date);
  if (report.commit) console.log('Versión de main: ' + report.commit.slice(0,10));
  console.log('Instaladas o actualizadas: ' + (report.updated.join(', ') || 'ninguna'));
  for (const msg of report.skipped) console.log('Se conservó ' + msg);
  for (const msg of report.errors) console.error(msg);
}

function lock(folder) {
  const file = path.join(folder, 'trabajando');
  const stat = fs.lstatSync(file, { throwIfNoEntry: false });
  if (stat && stat.isFile() && Date.now() - stat.mtimeMs > 30 * 60 * 1000) fs.unlinkSync(file);
  try { fs.writeFileSync(file, String(process.pid), { flag: 'wx' }); }
  catch (err) {
    if (err.code === 'EEXIST') throw Error('Ya hay una operación de EpiSkills en curso.');
    throw err;
  }
  return () => fs.unlinkSync(file);
}

export async function manage(job, action, target, schedule = timer, source = catalog) {
  const { folder, project, label } = job;
  const configFile = path.join(folder, 'config.json');
  const last = path.join(folder, 'ultima.json');
  if (action === 'activar') {
    if (project === path.parse(project).root || project === fs.realpathSync(job.home)) {
      throw Error('Ejecuta el comando en una carpeta de proyecto.');
    }
    const selected = await select(target);
    if (!selected) return;
    target = selected;
    directory(path.dirname(folder));
    directory(folder);
  } else if (!fs.existsSync(folder)) {
    if (action === 'actualizar') throw Error('Activa EpiSkills primero.');
    console.log('No hay una suscripción en este proyecto.');
    return;
  }
  const unlock = lock(folder);
  try {
    const prev = readJSON(configFile, null);
    if (prev && prev.project !== project) throw Error('La configuración corresponde a otro proyecto.');
    if (action === 'estado') {
      console.log('Suscripción: ' + (prev?.enabled ? prev.agents.join(' + ') : 'inactiva'));
      if (prev?.enabled) console.log(prev.schedule === 'Thu 11:00'
        ? 'Revisión los ' + weekly + '.'
        : 'Horario anterior. Ejecuta npx CarlosPinto91/EpiSkills para cambiarlo a los ' + weekly + '.');
      console.log('Identificador: ' + label + '\nProyecto: ' + project + '\nEstado local: ' + folder);
      printReport(readJSON(last, null));
      return;
    }
    function deactivate() {
      schedule({ ...job, node: prev.node, xdg: prev.xdg, legacy: !prev.schedule }, false);
      writeJSON(configFile, { ...prev, enabled: false });
    }
    if (action === 'desactivar') {
      if (prev) deactivate();
      console.log('Actualizaciones desactivadas. Las skills instaladas se conservan.');
      return;
    }
    let config = prev;
    let remote;
    if (action === 'activar') {
      const migrate = prev?.enabled && !prev.schedule;
      const register = !prev?.enabled || migrate;
      if (!register && prev.node !== job.node) throw Error('Cambió Node.js. Desactiva y vuelve a activar.');
      remote = await source();
      // v1.0 saved the daily task locally. Only a new activation may replace it.
      if (migrate) deactivate();
      if (register) {
        // The scheduler uses this reviewed version, never an updater downloaded from main.
        for (const name of ['cli.mjs','sync.mjs','timer.mjs']) {
          const dest = path.join(folder, name);
          const temp = dest + '.' + process.pid;
          fs.copyFileSync(path.join(path.dirname(script), name), temp, fs.constants.COPYFILE_EXCL);
          fs.renameSync(temp, dest);
        }
        schedule(job, true);
      }
      config = { project, enabled: true, agents: target, node: job.node,
        xdg: register ? job.xdg : prev.xdg, schedule: 'Thu 11:00' };
      try { writeJSON(configFile, config); }
      catch (error) {
        if (register) schedule(job, false);
        throw error;
      }
      console.log('Suscripción activa: ' + target.join(' + ') + '. Revisión los ' + weekly + ' en ' + project);
    }
    if (!config?.enabled) {
      if (action === 'tarea') return;
      throw Error('Activa EpiSkills primero.');
    }
    if (!config.agents?.length || !config.agents.every(agent => agents.has(agent))) throw Error('Destino no válido.');
    let report;
    try { report = await sync(config, folder, remote ? async () => remote : source); }
    catch (err) { report = { updated: [], skipped: [], errors: [err.message] }; }
    report.date = new Date().toISOString();
    writeJSON(last, report);
    printReport(report);
    if (report.errors.length) throw Error('Sincronización incompleta. Se reintentará en la próxima revisión.');
  } finally { unlock(); }
}

async function main() {
  const args = process.argv.slice(2);
  if (choices.has(args[0]) || args[0] === 'claude-code') args.unshift('activar');
  const [action = 'activar', target, extra] = args;
  if (action === '--help' || action === '-h') return console.log(usage);
  if (extra || !['activar','estado','actualizar','desactivar','tarea'].includes(action)
    || (target && action !== 'activar')) throw Error(usage);
  if (action === 'tarea') {
    const config = readJSON(path.join(path.dirname(script),'config.json'));
    if (!config?.enabled) return;
    const job = plan(config.project);
    if (job.entry !== script) throw Error('La tarea no corresponde a este proyecto.');
    return manage(job, action);
  }
  return manage(plan(process.cwd()), action, target);
}

if (process.argv[1] && fs.realpathSync(process.argv[1]) === script) {
  main().catch(err => { console.error('EpiSkills: ' + err.message); process.exitCode = 1; });
}
