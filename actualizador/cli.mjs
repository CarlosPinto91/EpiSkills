#!/usr/bin/env node
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { createInterface } from 'node:readline/promises';
import { agents, catalog, directory, readJSON, writeJSON, sync } from './sync.mjs';
import { timer } from './timer.mjs';
import { DEFAULT_SCHEDULE, weekly } from './schedule.mjs';

const script = fileURLToPath(import.meta.url);
const choices = new Map([['codex',['codex']], ['claude',['claude']], ['ambos',['codex','claude']]]);
const citationSkills = ['verify-refs', 'fulltext-retrieval', 'self-review'];
const usage = 'npx CarlosPinto91/EpiSkills instalar [citas|nombre-de-skill]\n'
  + 'npx CarlosPinto91/EpiSkills [codex|claude|ambos|estado|actualizar|desactivar]';

export function plan(project, home = os.homedir()) {
  project = fs.realpathSync(project);
  const label = 'EpiSkills-' + createHash('sha256').update(JSON.stringify([home, project])).digest('hex').slice(0,20);
  const folder = path.join(home, '.episkills', label);
  return { label, folder, project, home, node: process.execPath,
    entry: path.join(folder, 'cli.mjs'), platform: process.platform,
    uid: process.getuid?.(), xdg: process.env.XDG_CONFIG_HOME };
}

export function chatTarget(env) {
  const codex = Boolean(env.CODEX_THREAD_ID || env.CODEX_SESSION_ID);
  const claude = env.CLAUDECODE === '1' || Boolean(env.CLAUDE_CODE_SESSION_ID);
  if (codex === claude) return undefined;
  return codex ? 'codex' : 'claude';
}

async function select(value) {
  if (!value && process.stdin.isTTY) {
    const io = createInterface({ input: process.stdin, output: process.stdout });
    try {
      console.log('EpiSkills instalará todas las skills y seguirá el horario semanal publicado en GitHub.');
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
  if (report.scheduleWarning) console.warn(report.scheduleWarning);
  if (report.scheduleChange) console.log('Nuevo horario: cada ' + weekly(report.scheduleChange).label + '.');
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

function task(job, config) {
  return { ...job, node: config.node, xdg: config.xdg, schedule: config.schedule,
    legacy: !config.schedule, fixed: !config.followSchedule };
}

function reschedule(job, config, file, next, schedule) {
  weekly(next);
  const current = task(job, config);
  schedule({ ...current, previous: config.schedule, schedule: next }, true);
  try { writeJSON(file, { ...config, schedule: next }); }
  catch (err) {
    schedule({ ...current, previous: next }, true);
    throw err;
  }
}

export async function manage(job, action, target, schedule = timer, source = catalog) {
  const { folder, project, label } = job;
  const configFile = path.join(folder, 'config.json');
  const last = path.join(folder, 'ultima.json');
  const fromChat = action === 'activar' && target === undefined && !process.stdin.isTTY;
  if (action === 'activar' || action === 'instalar') {
    if (project === path.parse(project).root || project === fs.realpathSync(job.home)) {
      throw Error('Ejecuta el comando en una carpeta de proyecto.');
    }
    if (action === 'activar') {
      target = await select(fromChat ? chatTarget(process.env) : target);
      if (!target) return;
    } else if (target !== undefined && !/^[a-z0-9][a-z0-9-]{0,63}$/.test(target)) {
      throw Error(usage);
    }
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
    if (action === 'instalar') {
      // One selection, both project locations. Leave existing subscriptions untouched.
      const remote = await source();
      const names = target === 'citas' ? citationSkills : target ? [target] : null;
      const skills = remote.skills.filter(s => !names || names.includes(s.name));
      if (names && skills.length !== names.length) {
        throw Error('Faltan skills en el catálogo: ' + names.filter(n => !skills.some(s => s.name === n)).join(', '));
      }
      const report = await sync({ project, agents: choices.get('ambos') }, folder, () => ({ ...remote, skills }));
      printReport({ ...report, date: new Date().toISOString() });
      if (report.errors.length) throw Error('Instalación incompleta. Revisa los errores y repite el comando.');
      console.log('Abre una sesión nueva de Codex o Claude Code en este proyecto.');
      return;
    }
    if (action === 'estado') {
      console.log('Suscripción: ' + (prev?.enabled ? prev.agents.join(' + ') : 'inactiva'));
      if (prev?.enabled) {
        console.log(prev.schedule ? 'Revisión cada ' + weekly(prev.schedule).label + '.' : 'Revisión diaria.');
        console.log(prev.followSchedule ? 'Horario automático de GitHub (horario.json).'
          : 'Horario fijo. Ejecuta npx CarlosPinto91/EpiSkills una vez para recibir los cambios de horario.');
      }
      console.log('Identificador: ' + label + '\nProyecto: ' + project + '\nEstado local: ' + folder);
      printReport(readJSON(last, null));
      return;
    }
    function deactivate() {
      schedule(task(job, prev), false);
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
      // Running the short command from a second chat must keep the first subscription.
      if (fromChat && prev?.enabled) {
        target = [...agents.keys()].filter(agent => target.includes(agent) || prev.agents.includes(agent));
      }
      const migrate = prev?.enabled && !prev.followSchedule;
      const register = !prev?.enabled || migrate;
      if (!register && prev.node !== job.node) throw Error('Cambió Node.js. Desactiva y vuelve a activar.');
      remote = await source();
      const selected = register ? remote.schedule ?? prev?.schedule ?? DEFAULT_SCHEDULE : prev.schedule;
      weekly(selected);
      // Both v1.0 (daily) and v1.1 (weekly) have a fixed local worker.
      if (migrate) deactivate();
      if (register) {
        // The scheduler uses this reviewed version, never an updater downloaded from main.
        for (const name of ['cli.mjs','sync.mjs','timer.mjs','schedule.mjs']) {
          const dest = path.join(folder, name);
          const temp = dest + '.' + process.pid;
          fs.copyFileSync(path.join(path.dirname(script), name), temp, fs.constants.COPYFILE_EXCL);
          fs.renameSync(temp, dest);
        }
        schedule({ ...job, schedule: selected }, true);
      }
      config = { project, enabled: true, agents: target, node: job.node,
        xdg: register ? job.xdg : prev.xdg, schedule: selected, followSchedule: true };
      try { writeJSON(configFile, config); }
      catch (error) {
        if (register) schedule(task(job, config), false);
        throw error;
      }
      console.log('Suscripción activa: ' + target.join(' + ') + '. Revisión cada ' + weekly(selected).label + ' en ' + project);
    }
    if (!config?.enabled) {
      if (action === 'tarea') return;
      throw Error('Activa EpiSkills primero.');
    }
    if (!config.agents?.length || !config.agents.every(agent => agents.has(agent))) throw Error('Destino no válido.');
    let report;
    try {
      remote ??= await source();
      report = await sync(config, folder, () => remote);
      if (remote.scheduleWarning) report.scheduleWarning = remote.scheduleWarning;
      if (config.followSchedule && remote.schedule && remote.schedule !== config.schedule) {
        try {
          reschedule(job, config, configFile, remote.schedule, schedule);
          report.scheduleChange = remote.schedule;
        } catch (err) { report.errors.push('No se pudo cambiar el horario: ' + err.message); }
      }
    } catch (err) { report = { updated: [], skipped: [], errors: [err.message] }; }
    report.date = new Date().toISOString();
    writeJSON(last, report);
    printReport(report);
    if (report.errors.length) throw Error('Sincronización incompleta. Se reintentará en la próxima revisión.');
  } finally { unlock(); }
}

async function main() {
  const args = process.argv.slice(2);
  if (choices.has(args[0]) || args[0] === 'claude-code') args.unshift('activar');
  const [action = 'activar', target] = args;
  if (action === '--help' || action === '-h') return console.log(usage);
  if (args.length > 2 || !['activar','instalar','estado','actualizar','desactivar','tarea'].includes(action)
    || (target !== undefined && !['activar','instalar'].includes(action))) throw Error(usage);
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
