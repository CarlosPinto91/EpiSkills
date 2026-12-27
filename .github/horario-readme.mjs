import fs from 'node:fs';
import { parseSchedule, weekly } from '../actualizador/schedule.mjs';

const file = fs.lstatSync('horario.json');
if (!file.isFile() || file.size > 1024 || (process.platform !== 'win32' && (file.mode & 0o111))) {
  throw Error('horario.json debe ser un archivo normal de 1 KiB como máximo.');
}
const data = JSON.parse(fs.readFileSync('horario.json', 'utf8'));
const { day, hour, minute } = weekly(parseSchedule(data));
const h = hour % 12 || 12;
const clock = h + ':' + String(minute).padStart(2, '0') + (hour < 12 ? ' a. m.' : ' p. m.');
const label = 'cada ' + day + (h === 1 ? ' a la ' : ' a las ') + clock;

// Only the bold link to horario.json is managed. Preserve all other Markdown.
if (!fs.lstatSync('README.md').isFile()) throw Error('README.md debe ser un archivo normal.');
const readme = fs.readFileSync('README.md', 'utf8');
const link = /\*\*\[[^\[\]\r\n]+\]\(horario\.json\)\*\*/g;
if (readme.match(link)?.length !== 1) throw Error('Se esperaba un único enlace en negrita a horario.json.');
const next = readme.replace(link, '**[' + label + '](horario.json)**');
if (next !== readme) fs.writeFileSync('README.md', next);
