import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const script = fileURLToPath(new URL('../.github/horario-readme.mjs', import.meta.url));
const markdown = label => '<details>\n\n**[' + label + '](horario.json)** (hora local).\n\n</details>\n\n## Catálogo\n';

test('el README muestra el horario local, conserva el resto del texto y rechaza datos inválidos', t => {
  const cwd = fs.mkdtempSync(path.join(os.tmpdir(), 'episkills-readme-'));
  t.after(() => fs.rmSync(cwd, {recursive:true,force:true}));
  const readme = path.join(cwd,'README.md');
  const run = (dia,hora) => {
    fs.writeFileSync(path.join(cwd,'horario.json'),JSON.stringify({dia,hora}));
    return spawnSync(process.execPath,[script],{cwd,encoding:'utf8'});
  };
  fs.writeFileSync(readme,markdown('horario anterior'));
  for (const [day,clock,expected] of [
    ['jueves','11:00','cada jueves a las 11:00 a. m.'],
    ['SABADO','13:09','cada sábado a la 1:09 p. m.'],
    ['domingo','00:00','cada domingo a las 12:00 a. m.'],
    ['miércoles','12:30','cada miércoles a las 12:30 p. m.'],
    ['miércoles','12:30','cada miércoles a las 12:30 p. m.']
  ]) {
    const result=run(day,clock);
    assert.equal(result.status,0,result.stderr);
    assert.equal(fs.readFileSync(readme,'utf8'),markdown(expected));
  }
  const last=fs.readFileSync(readme,'utf8');
  assert.notEqual(run('jueves','24:00').status,0);
  assert.equal(fs.readFileSync(readme,'utf8'),last);
  fs.writeFileSync(readme,last+last);
  assert.notEqual(run('viernes','03:00').status,0);
  assert.equal(fs.readFileSync(readme,'utf8'),last+last);
});
