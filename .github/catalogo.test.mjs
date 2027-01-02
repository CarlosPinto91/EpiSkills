import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { generate } from './catalogo-readme.mjs';

test('las fichas del catálogo presentan autoría, uso, ejemplo, instalación y licencia en el orden de la plantilla', () => {
  const root = fileURLToPath(new URL('../', import.meta.url));
  const dirs = dir => fs.readdirSync(dir, { withFileTypes:true })
    .filter(entry => entry.isDirectory()).map(entry => path.join(dir,entry.name));
  function check(dir, group = false) {
    const name = path.relative(root,dir);
    const page = fs.readFileSync(path.join(dir,'README.md'),'utf8').replaceAll('\r','');
    const intro = page.split(/^## /m)[0];
    const first = intro.split(/^# .+\n\n/m)[1]?.split('\n\n')[0] || '';
    assert.match(first, /\[[^\]]+\]\(https?:\/\//, name + ' debe enlazar la autoría en el primer párrafo');
    assert.match(intro, /\*\*\[Probar[^\]]*\]\([^)]+\)\*\*/, name + ' debe enlazar su ejemplo');
    assert.match(intro, /\[Leer las instrucciones originales\]\([^)]+\)/, name);
    const table = page.search(/^\| .+ \|$/m);
    const install = page.indexOf('\n## Instalación\n');
    const credits = page.search(/^## Autoría y licencias?$/m);
    assert.ok(table >= intro.length && install > table && credits > install, name + ' debe seguir la plantilla de CONTRIBUTING.md');
    if (group) {
      assert.ok(intro.includes('](ejemplo/)'), name + ' debe enlazar su prueba en una página propia');
      const demo = fs.readFileSync(path.join(dir,'ejemplo','README.md'),'utf8');
      assert.match(demo, /^## Repite la prueba/m, name);
      assert.match(demo, /^## Comprueba el resultado/m, name);
    }
  }
  for (const dir of dirs(path.join(root,'skills'))) {
    if (fs.existsSync(path.join(dir,'SKILL.md'))) check(dir);
  }
  for (const category of dirs(path.join(root,'ejemplos'))) {
    for (const dir of dirs(category)) {
      const card = path.join(dir,'ficha.json');
      if (fs.existsSync(card) && JSON.parse(fs.readFileSync(card,'utf8')).tipo === 'subcategoria') check(dir,true);
    }
  }
});

function repo(t) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'episkills-catalogo-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const file = name => path.join(root, name);
  const read = (name = 'README.md') => fs.readFileSync(file(name), 'utf8');
  const write = (name, body) => {
    fs.mkdirSync(path.dirname(file(name)), { recursive: true });
    fs.writeFileSync(file(name), body);
  };
  const skill = (id, category) => {
    write('skills/' + id + '/SKILL.md', '---\nname: ' + id + '\ndescription: >-\n  Calcula tasas\n  por grupo. Otra frase.\n---\n');
    write('skills/' + id + '/README.md', '# ' + id.toUpperCase() + '\n');
    write('ejemplos/' + category + '/' + id + '/README.md', '# Prueba de ' + id + '\n');
    write('recursos/' + id + '.png', 'icono');
  };
  write('README.md', '<details>Instalar</details>\n\n<!-- episkills:inicio -->\n<!-- episkills:fin -->\n\nCréditos\n');
  return { file, read, write, skill, build: () => generate(root) };
}

test('agrupa por categoría, ordena, conserva los demás bloques y genera enlaces relativos', t => {
  const { read, write, skill, build } = repo(t);
  skill('tasas', 'epidemiologia');
  skill('ajustes', 'epidemiologia');
  skill('mapas', 'salud-publica');
  write('ejemplos/salud-publica/README.md', 'Notas propias\n\n## Salud pública y territorio\n');
  assert.equal(build(), 3);
  const main = read();
  assert.ok(main.startsWith('<details>Instalar</details>'));
  assert.ok(main.endsWith('Créditos\n'));
  assert.equal(main.match(/<table /g).length, 2);
  assert.equal(main.match(/>Probar<\/a>/g).length, 3);
  assert.ok(main.includes('<a name="epidemiología"></a>\n\n### 🔎 Epidemiología'));
  assert.ok(main.indexOf('### 🔎 Epidemiología') < main.indexOf('AJUSTES'));
  assert.equal(main.match(/^---$/gm).length, 1);
  assert.ok(main.indexOf('AJUSTES') < main.indexOf('TASAS'));
  assert.ok(main.indexOf('TASAS') < main.indexOf('### 🏥 Salud pública y territorio'));
  assert.ok(main.includes('Calcula tasas por grupo.</td>'));
  assert.ok(main.includes('src="recursos/tasas.png" width="48" height="48"'));
  assert.ok(main.includes('href="ejemplos/epidemiologia/tasas/">Probar'));
  assert.ok(main.includes('href="skills/tasas/SKILL.md">Código'));
  const index = read('ejemplos/salud-publica/README.md');
  assert.ok(index.startsWith('Notas propias'));
  assert.ok(index.includes('Prueba de mapas</td>'));
  assert.ok(index.includes('href="mapas/">Probar'));
  assert.ok(index.includes('href="../../skills/mapas/SKILL.md">Código'));
  assert.equal(build(), 0);
});

test('la portada y el índice de una categoría respetan los pasos y luego el orden alfabético', t => {
  const { read, write, skill, build } = repo(t);
  for (const id of ['alfa', 'beta', 'gamma', 'delta']) skill(id, 'area');
  write('ejemplos/area/gamma/ficha.json', '{"paso":1}');
  write('ejemplos/area/beta/ficha.json', '{"paso":2}');
  build();
  for (const page of [read(), read('ejemplos/area/README.md')]) {
    const names = [...page.matchAll(/<strong><a [^>]+>([^<]+)<\/a><\/strong>/g)].map(m => m[1]);
    assert.deepEqual(names, ['GAMMA', 'BETA', 'ALFA', 'DELTA']);
  }
  assert.equal(build(), 0);
});

test('muestra una fila para la subcategoría y conserva el orden y las rutas de cada paso', t => {
  const { read, write, skill, file, build } = repo(t);
  const base = 'ejemplos/investigacion/citas/';
  write(base + 'README.md', '# Mi ejercicio\n');
  write(base + 'ficha.json', JSON.stringify({
    tipo: 'subcategoria', nombre: 'Citas & datos', descripcion: 'Comparan cifras y fuentes.', ejemplo: '¿El valor es <5?'
  }));
  for (const [i, id] of ['verificar','buscar','comparar'].entries()) {
    skill(id, 'investigacion/citas');
    write(base + id + '/ficha.json', JSON.stringify({ paso: i + 1, ejemplo: 'Paso ' + (i + 1) }));
  }
  skill('tasas', 'investigacion');
  build();
  const main = read();
  assert.equal(main.match(/>Probar<\/a>/g).length, 2);
  assert.ok(main.includes('Citas &amp; datos') && main.includes('Comparan cifras y fuentes.'));
  assert.equal(main.match(/>Skill<\/th>/g).length, 2);
  assert.ok(!main.includes('>Subcategoría</th>'));
  assert.ok(main.includes('>¿Para qué sirve?</th>') && !main.includes('>Ejemplo</th>'));
  assert.ok(!main.includes('¿El valor es') && !main.includes('Paso 1'));
  assert.ok(main.includes('href="ejemplos/investigacion/citas/">Probar'));
  assert.ok(main.includes('href="ejemplos/investigacion/#citas">Ver skills'));
  assert.ok(!main.includes('skills/verificar/'));
  assert.ok(main.includes('href="ejemplos/investigacion/tasas/">Probar'));
  const index = read('ejemplos/investigacion/README.md');
  assert.ok(index.includes('<a name="citas">'));
  assert.ok(index.includes('Comparan cifras y fuentes.') && index.includes('>Ejemplo</th>'));
  assert.ok(index.indexOf('Paso 1') < index.indexOf('Paso 2') && index.indexOf('Paso 2') < index.indexOf('Paso 3'));
  assert.ok(index.includes('href="citas/verificar/">Probar'));
  assert.ok(index.includes('href="../../skills/buscar/SKILL.md">Código'));
  assert.ok(index.includes('src="../../recursos/comparar.png"'));
  assert.equal(read(base + 'README.md'), '# Mi ejercicio\n');
  assert.equal(build(), 0);
  write(base + 'ejemplo/README.md', '# Prueba reproducible\n');
  build();
  assert.ok(read().includes('<strong><a href="ejemplos/investigacion/citas/">Citas &amp; datos</a>'));
  assert.ok(read().includes('href="ejemplos/investigacion/citas/ejemplo/">Probar'));
  assert.ok(read('ejemplos/investigacion/README.md').includes('href="citas/ejemplo/"><strong>Probar el ejercicio'));
  assert.equal(build(), 0);
  for (const id of ['verificar','buscar','comparar']) fs.unlinkSync(file('skills/' + id + '/SKILL.md'));
  build();
  assert.ok(!read().includes('Citas &amp; datos'));
  assert.ok(!read('ejemplos/investigacion/README.md').includes('citas/'));
  assert.ok(read().includes('TASAS'));
});

test('rechaza pasos inválidos y ejemplos repetidos en distintos niveles sin publicar cambios', t => {
  const { read, write, skill, build } = repo(t);
  const initial = read();
  write('ejemplos/area/grupo/README.md', '# Grupo');
  write('ejemplos/area/grupo/ficha.json', '{"tipo":"subcategoria","nombre":"Grupo","ejemplo":"Informe"}');
  skill('datos', 'area/grupo');
  write('ejemplos/area/grupo/datos/ficha.json', '{"paso":0}');
  assert.throws(build, /entero positivo/);
  write('ejemplos/area/grupo/datos/ficha.json', '{"paso":1}');
  write('ejemplos/area/datos/README.md', '# Otro ejemplo');
  assert.throws(build, /dos categorías o subcategorías/);
  assert.equal(read(), initial);
});

test('las fichas se editan, se escapan los textos y las filas se trasladan o retiran sin duplicados', t => {
  const { read, write, skill, file, build } = repo(t);
  skill('prueba', 'mapas');
  write('ejemplos/mapas/prueba/ficha.json', JSON.stringify({
    nombre: 'A & B', descripcion: 'Un valor <5 y "otro".', ejemplo: 'Mi ejemplo'
  }));
  build();
  assert.ok(read().includes('A &amp; B'));
  assert.ok(read().includes('Un valor &lt;5 y &quot;otro&quot;.'));
  assert.ok(read('ejemplos/mapas/README.md').includes('Mi ejemplo'));
  fs.mkdirSync(file('ejemplos/bioestadistica'));
  fs.renameSync(file('ejemplos/mapas/prueba'), file('ejemplos/bioestadistica/prueba'));
  write('ejemplos/bioestadistica/prueba/ficha.json', '{"descripcion":"Texto revisado."}');
  build();
  assert.ok(read().includes('### 📊 Bioestadística'));
  assert.ok(read().includes('Texto revisado.'));
  assert.equal(read().match(/>Probar<\/a>/g).length, 1);
  assert.ok(!read('ejemplos/mapas/README.md').includes('prueba/'));
  fs.unlinkSync(file('skills/prueba/SKILL.md'));
  build();
  assert.ok(!read().includes('<table'));
  assert.ok(!read('ejemplos/bioestadistica/README.md').includes('prueba/'));
});

test('espera el ejemplo, genera el PNG y respeta un ícono personalizado', t => {
  const warning = t.mock.method(console, 'warn', () => {});
  const { read, write, skill, file, build } = repo(t);
  skill('tasas', 'medidas');
  fs.unlinkSync(file('recursos/tasas.png'));
  fs.unlinkSync(file('ejemplos/medidas/tasas/README.md'));
  build();
  assert.ok(!read().includes('>Probar'));
  write('ejemplos/medidas/tasas/README.md', '# Prueba');
  build();
  assert.equal(warning.mock.callCount(), 1);
  const png = file('recursos/automaticos/tasas.png');
  const first = fs.readFileSync(png);
  assert.ok(read().includes('src="recursos/automaticos/tasas.png"'));
  assert.ok(read('ejemplos/medidas/README.md').includes('src="../../recursos/automaticos/tasas.png"'));
  assert.equal(build(), 0);
  write('ejemplos/medidas/tasas/ficha.json', '{"icono":"mapa"}');
  assert.equal(build(), 1);
  assert.notDeepEqual(fs.readFileSync(png), first);
  write('recursos/tasas.png', 'imagen propia');
  build();
  assert.equal(read('recursos/tasas.png'), 'imagen propia');
  assert.ok(read().includes('src="recursos/tasas.png"'));
  assert.ok(!read().includes('automaticos/'));
  assert.equal(build(), 0);
});

test('protege el catálogo y los archivos si hay conflictos o faltan marcadores', t => {
  const { read, write, skill, file, build } = repo(t);
  skill('tasas', 'medidas');
  build();
  const last = read();
  assert.ok(last.includes('>Probar'));
  write('ejemplos/otra/tasas/README.md', '# Duplicado');
  assert.throws(build, /dos categorías/);
  assert.equal(read(), last);
  fs.unlinkSync(file('ejemplos/otra/tasas/README.md'));
  fs.unlinkSync(file('recursos/tasas.png'));
  write('README.md', 'Contenido sin marcadores');
  assert.throws(build, /marcadores/);
  assert.equal(read(), 'Contenido sin marcadores');
  assert.ok(!fs.existsSync(file('recursos/automaticos/tasas.png')));
});
