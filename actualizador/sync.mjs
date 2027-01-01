import * as fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { parseSchedule } from './schedule.mjs';

export const REPO = 'CarlosPinto91/EpiSkills';
export const agents = new Map([['codex', '.agents'], ['claude', '.claude']]);
const MAX_BYTES = 32 * 1024 * 1024;
const sha = /^[a-f0-9]{40}$/;

export function readJSON(file, fallback) {
  const stat = fs.lstatSync(file, { throwIfNoEntry: false });
  if (!stat) return fallback;
  if (!stat.isFile() || stat.size > MAX_BYTES) throw Error('Archivo de estado no válido: ' + file);
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

export function writeJSON(file, data) {
  const tmp = file + '.' + process.pid + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify(data, null, 2) + '\n', { flag: 'wx', mode: 0o600 });
  fs.renameSync(tmp, file);
}

export function directory(dir) {
  const stat = fs.lstatSync(dir, { throwIfNoEntry: false });
  if (!stat) fs.mkdirSync(dir, { mode: 0o700 });
  else if (!stat.isDirectory()) throw Error('No se permiten enlaces ni archivos en ' + dir);
  return dir;
}

async function download(url, limit = MAX_BYTES) {
  const response = await fetch(url, {
    headers: { 'User-Agent': 'EpiSkills/1.3' },
    redirect: 'error', signal: AbortSignal.timeout(25000)
  });
  if (!response.ok) throw Error('GitHub respondió HTTP ' + response.status);
  const chunks = [];
  let size = 0;
  for await (const chunk of response.body) {
    size += chunk.length;
    if (size > limit) throw Error('Descarga demasiado grande.');
    chunks.push(chunk);
  }
  return Buffer.concat(chunks);
}

function safePart(part) {
  return part && !part.startsWith('.') && !/[. ]$|[\\<>:"|?*\x00-\x1f]/.test(part)
    && !/^(con|prn|aux|nul|com[0-9]|lpt[0-9])(\.|$)/i.test(part);
}

// One immutable Git tree per run. Never check out or run code from the repository.
export async function catalog() {
  const url = 'https://api.github.com/repos/' + REPO + '/git/trees/main?recursive=1';
  const tree = JSON.parse((await download(url)).toString('utf8'));
  if (tree.truncated || !sha.test(tree.sha) || !Array.isArray(tree.tree)) throw Error('Catálogo incompleto.');
  const groups = new Map();
  for (const entry of tree.tree) {
    const parts = entry.path.split('/');
    const name = parts[1];
    if (parts[0] !== 'skills' || parts.length < 3 || entry.type === 'tree') continue;
    if (!groups.has(name)) groups.set(name, []);
    groups.get(name).push({ ...entry, parts: parts.slice(2) });
  }
  const skills = [];
  for (const [name, files] of groups) {
    if (!files.some(f => f.parts.join('/') === 'SKILL.md')) continue;
    const seen = new Set();
    let bytes = 0;
    if (!/^[a-z0-9][a-z0-9-]{0,63}$/.test(name) || !safePart(name)) throw Error('Nombre de skill no válido.');
    for (const f of files) {
      const key = f.path.normalize('NFC').toLowerCase();
      bytes += f.size;
      if (!['100644', '100755'].includes(f.mode) || f.type !== 'blob' || !sha.test(f.sha)
        || !Number.isSafeInteger(f.size) || f.size < 0 || bytes > MAX_BYTES
        || !f.parts.every(safePart) || seen.has(key)) throw Error('Archivo no admitido en ' + name);
      seen.add(key);
    }
    const revision = tree.tree.find(f => f.type === 'tree' && f.path === 'skills/' + name)?.sha;
    if (!sha.test(revision)) throw Error('Revisión no válida.');
    skills.push({ name, revision, files });
  }
  if (!skills.length) throw Error('No se encontró ninguna skill en el catálogo.');
  const result = { commit: tree.sha, skills };
  // A bad schedule must not block skill downloads or reset the last good time.
  try {
    const file = tree.tree.find(entry => entry.path === 'horario.json');
    if (file?.type !== 'blob' || file.mode !== '100644' || !sha.test(file.sha)
      || !Number.isSafeInteger(file.size) || file.size < 1 || file.size > 1024) throw Error('Archivo ausente o no válido.');
    const data = await verifiedFile(file, tree.sha);
    result.schedule = parseSchedule(JSON.parse(data.toString('utf8')));
  } catch {
    result.scheduleWarning = 'No se pudo validar horario.json. Se mantiene el horario local.';
  }
  return result;
}

async function verifiedFile(file, commit) {
  const url = 'https://raw.githubusercontent.com/' + REPO + '/' + commit + '/'
    + file.path.split('/').map(encodeURIComponent).join('/');
  const buf = await download(url, file.size);
  const id = createHash('sha1').update('blob ' + buf.length + '\0').update(buf).digest('hex');
  if (file.size !== buf.length || file.sha !== id) throw Error('Descarga incompleta de ' + file.path);
  return buf;
}

async function loadFiles(skill, commit) {
  const data = new Map();
  for (const file of skill.files) {
    data.set(file.parts.join('/'), await verifiedFile(file, commit));
  }
  const meta = data.get('SKILL.md').toString('utf8').match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  if (!meta || !new RegExp('^name:\\s*["\']?' + skill.name + '["\']?\\s*$', 'm').test(meta[1])) {
    throw Error('El nombre de SKILL.md no coincide con ' + skill.name);
  }
  return data;
}

// Same content hash as skills-lock.json v2, including normalization of Windows line endings.
function fingerprint(files) {
  const hash = createHash('sha256');
  const sorted = [...files.keys()].sort((a,b) => Buffer.compare(Buffer.from(a), Buffer.from(b)));
  for (const name of sorted) {
    let buf = files.get(name);
    if (!buf.includes(0)) buf = Buffer.from(buf.toString('latin1').replaceAll('\r\n', '\n'), 'latin1');
    hash.update(name + '\0' + buf.length + '\0').update(buf);
  }
  return hash.digest('hex');
}

function localHash(dir) {
  if (!fs.lstatSync(dir, { throwIfNoEntry: false })) return null;
  const files = new Map();
  let size = 0;
  function visit(folder, prefix) {
    if (!fs.lstatSync(folder).isDirectory()) throw Error('Carpeta enlazada o no válida.');
    for (const item of fs.readdirSync(folder, { withFileTypes: true })) {
      const p = path.join(folder, item.name);
      const key = prefix + item.name;
      if (item.isDirectory()) visit(p, key + '/');
      else {
        const stat = fs.lstatSync(p);
        size += stat.size;
        if (!stat.isFile() || size > MAX_BYTES) throw Error('Contenido local no admitido.');
        files.set(key, fs.readFileSync(p));
      }
    }
  }
  visit(dir, '');
  return fingerprint(files);
}

function replaceCopy(dir, skill, files, previous) {
  // The parent may have changed during the download. Never stage outside the project.
  const parent = path.dirname(dir);
  if (fs.realpathSync(parent) !== parent) throw Error('Cambió la carpeta de destino.');
  const stage = fs.mkdtempSync(path.join(parent, '.episkills-'));
  const fresh = path.join(stage, 'new');
  const backup = path.join(stage, 'old');
  try {
    for (const file of skill.files) {
      const target = path.join(fresh, ...file.parts);
      fs.mkdirSync(path.dirname(target), { recursive: true });
      fs.writeFileSync(target, files.get(file.parts.join('/')), { flag: 'wx', mode: file.mode === '100755' ? 0o755 : 0o644 });
    }
    if (localHash(dir) !== previous) throw Error('Cambio local durante la descarga.');
    if (previous !== null) fs.renameSync(dir, backup);
    try { fs.renameSync(fresh, dir); }
    catch (err) {
      if (previous !== null) fs.renameSync(backup, dir);
      throw err;
    }
    if (previous !== null) fs.rmSync(backup, { recursive: true });
  } finally {
    if (fs.existsSync(fresh)) fs.rmSync(fresh, { recursive: true });
    // Keep the backup if the filesystem refused to restore it.
    if (!fs.existsSync(backup)) fs.rmdirSync(stage);
  }
}

export async function sync(config, folder, remote = catalog) {
  if (fs.realpathSync(config.project) !== config.project) throw Error('Cambió la ruta del proyecto.');
  const { commit, skills } = await remote();
  const lock = readJSON(path.join(config.project, 'skills-lock.json'), {}).skills ?? {};
  const history = path.join(folder, 'copias.json');
  const copies = readJSON(history, {});
  const report = { commit, updated: [], skipped: [], errors: [] };
  for (const skill of skills) {
    const { name, revision } = skill;
    let fetched;
    for (const agent of config.agents) {
      const key = agent + '/' + name;
      try {
        const own = copies[key];
        const entry = Object.hasOwn(lock, name) ? lock[name] : null;
        if (entry && entry.source?.toLowerCase() !== REPO.toLowerCase()) {
          report.skipped.push(key + ' (otra fuente)');
          continue;
        }
        const base = directory(path.join(config.project, agents.get(agent)));
        const dir = path.join(directory(path.join(base, 'skills')), name);
        const current = localHash(dir);
        if (own?.revision === revision && current === own.hash) continue;
        fetched ??= loadFiles(skill, commit);
        const data = await fetched;
        const hash = fingerprint(data);
        if (current !== null && current !== hash && current !== (own?.hash ?? entry?.computedHash)) {
          report.skipped.push(key + ' (cambios locales)');
          continue;
        }
        if (hash !== current) {
          replaceCopy(dir, skill, data, current);
          report.updated.push(key);
        }
        copies[key] = { revision, hash };
        writeJSON(history, copies);
      } catch (err) { report.errors.push(key + ': ' + err.message); }
    }
  }
  return report;
}
