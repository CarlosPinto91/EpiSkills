import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'yaml';
import { renderIcon } from './iconos.mjs';

const start = '<!-- episkills:inicio -->';
const end = '<!-- episkills:fin -->';
const slug = /^[a-z0-9][a-z0-9-]{0,63}$/;
const collator = new Intl.Collator('es', { numeric: true });
const headings = new Map([
  ['epidemiologia', 'Epidemiología'], ['salud-publica', 'Salud pública'],
  ['bioestadistica', 'Bioestadística'], ['visualizacion-de-datos', 'Visualización de datos']
]);

const sectionIcons = new Map([
  ['bioestadistica', '📊'], ['investigacion', '🔬'], ['visualizacion-de-datos', '📈'],
  ['epidemiologia', '🔎'], ['salud-publica', '🏥']
]);

function coverHeading(category, title) {
  // Preserve links to the original headings when adding the icon.
  const anchor = title.trim().toLowerCase().replace(/[^\p{L}\p{N} _-]/gu, '').replace(/ +/g, '-');
  const icon = sectionIcons.get(category) ?? '📂';
  return '<a name="' + (anchor || category) + '"></a>\n\n### ' + icon + ' ' + text(title);
}

function folders(dir) {
  if (!fs.lstatSync(dir).isDirectory()) throw Error('Directorio no válido: ' + dir);
  return fs.readdirSync(dir, { withFileTypes: true }).filter(d => d.isDirectory() && slug.test(d.name))
    .map(d => d.name).sort();
}

function exists(file) {
  const stat = fs.lstatSync(file, { throwIfNoEntry: false });
  if (stat && !stat.isFile()) throw Error('Se esperaba un archivo normal: ' + file);
  return Boolean(stat);
}

function read(file) {
  return exists(file) ? fs.readFileSync(file, 'utf8') : '';
}

function text(value) {
  if (typeof value !== 'string' || !value.trim()) throw Error('Falta un texto para la tabla.');
  return value.trim().replace(/\s+/g, ' ').replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function summary(description) {
  if (typeof description !== 'string') return '';
  const first = description.trim().replace(/\s+/g, ' ').split(/(?<=[.!?])\s+/)[0];
  return first.length <= 120 ? first : first.slice(0, 117).replace(/\s+\S*$/, '') + '…';
}

function table(rows, { examples = false, grouped = false, subcategory = '' } = {}) {
  const prefix = examples ? '../../' : '';
  const lines = [
    '<table width="100%">',
    '  <tr>',
    '    <th width="296" align="left">Skill</th>',
    '    <th width="420" align="left">' + (examples ? 'Ejemplo' : '¿Para qué sirve?') + '</th>',
    '    <th width="150" align="left">Enlaces</th>',
    '  </tr>'
  ];
  for (const item of rows) {
    const index = 'ejemplos/' + item.category + '/';
    const examplePath = (examples ? subcategory : index) + item.id + '/';
    const page = grouped ? examplePath : prefix + 'skills/' + item.id + '/';
    const demo = grouped ? examplePath + item.demoSuffix : examplePath;
    const more = grouped ? index + '#' + item.id : page + 'SKILL.md';
    const label = grouped ? 'Ver skills' : 'Código';
    const icon = prefix + item.icon;
    const name = text(item.name);
    lines.push(
      '  <tr>',
      '    <td width="296" valign="middle"' + (grouped ? '' : ' nowrap') + '><a href="' + page + '"><img src="' + icon + '" width="48" height="48" alt="' + name + '" align="center"></a> &nbsp; <strong><a href="' + page + '">' + name + '</a></strong></td>',
      '    <td width="420" valign="middle">' + text(examples ? item.example : item.description) + '</td>',
      '    <td width="150" valign="middle" nowrap><a href="' + demo + '">Probar</a>&nbsp;|&nbsp;<a href="' + more + '">' + label + '</a></td>',
      '  </tr>'
    );
  }
  return [...lines, '</table>'].join('\n');
}

function replaceBlock(input, body, file) {
  const before = input.indexOf(start);
  const after = input.indexOf(end);
  if (before < 0 || after < before || before !== input.lastIndexOf(start) || after !== input.lastIndexOf(end)) {
    throw Error('Revisa los marcadores del catálogo en ' + file);
  }
  const block = ('\n\n' + body + '\n\n').replaceAll('\n', input.includes('\r\n') ? '\r\n' : '\n');
  return input.slice(0, before + start.length) + block + input.slice(after);
}

function byName(a, b) {
  return collator.compare(a.name, b.name) || a.id.localeCompare(b.id);
}

function byStep(a, b) {
  return a.step - b.step || byName(a, b);
}

export function generate(root) {
  const at = (...parts) => path.join(root, ...parts);
  const groups = new Map();
  const locations = new Map();
  const changes = new Map();
  if (!fs.lstatSync(at('recursos')).isDirectory()) throw Error('Se esperaba la carpeta recursos.');
  const auto = at('recursos', 'automaticos');
  const folder = fs.lstatSync(auto, { throwIfNoEntry: false });
  if (folder && !folder.isDirectory()) throw Error('Se esperaba la carpeta recursos/automaticos.');
  const icons = new Map();
  for (const category of folders(at('ejemplos'))) {
    const dir = at('ejemplos', category);
    const index = read(path.join(dir, 'README.md'));
    const title = index.match(/^##? +(.+)$/m)?.[1].trim() || headings.get(category)
      || category[0].toUpperCase() + category.slice(1).replaceAll('-', ' ');
    const group = { category, title, index, rows: [], subcategories: [] };
    groups.set(category, group);
    function register(id, demo, rows, card) {
      if (locations.has(id)) throw Error('Hay ejemplos de ' + id + ' en dos categorías o subcategorías.');
      locations.set(id, { category, demo, rows, card });
    }
    for (const id of folders(dir)) {
      const folder = path.join(dir, id);
      if (!exists(path.join(folder, 'README.md'))) continue;
      const card = JSON.parse(read(path.join(folder, 'ficha.json')) || '{}');
      if (card.tipo !== 'subcategoria') {
        register(id, folder, group.rows, card);
        continue;
      }
      const children = folders(folder);
      const demoSuffix = children.includes('ejemplo') && exists(path.join(folder, 'ejemplo', 'README.md')) ? 'ejemplo/' : '';
      const sub = { id, category, name: card.nombre, description: card.descripcion, demoSuffix, rows: [] };
      group.subcategories.push(sub);
      for (const child of children) {
        if (child === 'ejemplo') continue;
        const demo = path.join(folder, child);
        if (exists(path.join(demo, 'README.md'))) register(child, demo, sub.rows);
      }
    }
  }

  for (const id of folders(at('skills'))) {
    const skill = at('skills', id);
    const source = read(path.join(skill, 'SKILL.md'));
    if (!source) continue;
    const location = locations.get(id);
    if (!location) {
      console.warn('::warning::' + id + ' queda pendiente. Falta ejemplos/<categoria>/' + id + '/README.md');
      continue;
    }
    const front = source.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
    if (!front) throw Error('Faltan los metadatos de ' + id + '/SKILL.md');
    const meta = parse(front[1], { schema: 'failsafe', maxAliasCount: 0 });
    if (meta?.name !== id) throw Error('El campo name de SKILL.md debe coincidir con ' + id);
    const { category, demo, rows } = location;
    const card = location.card ?? JSON.parse(read(path.join(demo, 'ficha.json')) || '{}');
    const title = read(path.join(skill, 'README.md')).match(/^# +(.+)$/m)?.[1];
    const example = read(path.join(demo, 'README.md')).match(/^# +(.+)$/m)?.[1];
    const name = card.nombre ?? title ?? source.match(/^# +(.+)$/m)?.[1] ?? (id[0].toUpperCase() + id.slice(1).replaceAll('-', ' '));
    let icon = 'recursos/' + id + '.png';
    if (!exists(at(icon))) {
      icon = 'recursos/automaticos/' + id + '.png';
      const png = renderIcon({ id, name, category, description: meta.description, example, card });
      if (!exists(at(icon)) || !fs.readFileSync(at(icon)).equals(png)) icons.set(at(icon), png);
    }
    if (card.paso !== undefined && (!Number.isSafeInteger(card.paso) || card.paso < 1)) {
      throw Error('El paso debe ser un entero positivo en ' + demo);
    }
    rows.push({ id, category, name, icon, step: card.paso ?? Number.MAX_SAFE_INTEGER,
      description: card.descripcion ?? summary(meta.description), example: card.ejemplo ?? example ?? name });
  }

  const sections = [];
  for (const { category, title, rows, index, subcategories } of [...groups.values()].sort((a,b) => collator.compare(a.title,b.title))) {
    const active = subcategories.filter(sub => sub.rows.length).sort(byName);
    if (!rows.length && !active.length && !index.includes(start)) continue;
    const heading = '## ' + text(title);
    const main = [];
    const examples = [];
    if (active.length) {
      for (const sub of active) {
        sub.rows.sort(byStep);
        sub.icon = sub.rows[0].icon;
        sub.description ??= sub.rows.map(row => row.description).join(' ');
        const link = sub.id + '/';
        examples.push('<a name="' + sub.id + '"></a>\n\n### <a href="' + link + '">' + text(sub.name) + '</a>',
          '<p>' + text(sub.description) + ' <a href="' + link + sub.demoSuffix + '"><strong>Probar el ejercicio</strong></a></p>',
          table(sub.rows, { examples: true, subcategory: link }));
      }
      main.push(table(active, { grouped: true }));
    }
    if (rows.length) {
      rows.sort(byStep);
      main.push(table(rows));
      if (active.length) examples.push('### Otras skills');
      examples.push(table(rows, { examples: true }));
    }
    if (main.length) sections.push([coverHeading(category, title), ...main].join('\n\n'));
    const file = at('ejemplos',category,'README.md');
    let base = index || '[EpiSkills](../../) / Ejemplos\n\n' + heading + '\n';
    if (!base.includes(start) && !base.includes(end)) base = base.trimEnd() + '\n\n' + start + '\n' + end + '\n';
    const next = replaceBlock(base, examples.join('\n\n'), file);
    if (next !== index) changes.set(file, next);
  }
  const file = at('README.md');
  const original = read(file);
  const next = replaceBlock(original, sections.join('\n\n---\n\n'), file);
  if (next !== original) changes.set(file, next);

  // Validate the whole catalog before saving any artwork or Markdown.
  if (icons.size && !folder) fs.mkdirSync(auto);
  for (const [dest, png] of icons) fs.writeFileSync(dest, png);
  for (const [dest, contents] of changes) fs.writeFileSync(dest, contents);
  return changes.size + icons.size;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  console.log('Archivos del catálogo actualizados: ' + generate(process.cwd()));
}
