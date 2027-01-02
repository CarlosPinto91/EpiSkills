import test from 'node:test';
import assert from 'node:assert/strict';
import { renderIcon, selectIcon } from './iconos.mjs';

const cases = {
  video: 'Crea videos educativos con animaciones 3D',
  mapa: 'Mapea la incidencia por municipio',
  metaanalisis: 'Create a forest plot for a meta-analysis',
  supervivencia: 'Estima curvas de Kaplan-Meier',
  regresion: 'Ajusta una regresión logística',
  vacunas: 'Estima la cobertura de vacunación',
  poblacion: 'Calcula el tamaño de muestra para una encuesta',
  vigilancia: 'Genera alertas de vigilancia epidemiológica',
  brote: 'Investiga brotes y cadenas de contagio',
  tasas: 'Calcula tasas de mortalidad por edad',
  evidencia: 'Search PubMed for recent papers',
  calendario: 'Convierte fechas a semanas epidemiológicas',
  tabla: 'Crea una tabla descriptiva',
  datos: 'Limpia bases de datos y valores faltantes',
  graficos: 'Revisa gráficos antes de publicarlos',
  estadistica: 'Contrasta hipótesis para dos muestras',
  calculadora: 'Calcula el índice de masa corporal',
  informe: 'Redacta un informe técnico',
  salud: 'Evalúa un programa de salud pública'
};

test('identifica funciones en español e inglés y dibuja PNG transparentes de 144 × 144', () => {
  const rendered = new Set();
  for (const [topic, description] of Object.entries(cases)) {
    const input = { id: 'mi-skill', description };
    assert.equal(selectIcon(input).topic, topic, description);
    const png = renderIcon(input);
    assert.equal(png.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
    assert.equal(png.readUInt32BE(16), 144);
    assert.equal(png.readUInt32BE(20), 144);
    assert.equal(png[25], 6); // RGBA
    assert.ok(png.length > 1000);
    rendered.add(png.toString('base64'));
  }
  assert.equal(rendered.size, Object.keys(cases).length);
});

test('prioriza el nombre, elige el detalle por acción y conserva los resultados al repetir', () => {
  assert.deepEqual(selectIcon({ id: 'motion-educator', description: 'Create and review educational videos' }),
    { topic: 'video', badge: 'reproducir' });
  const chart = { id: 'roast-my-chart', description: 'Review charts, maps and dashboards' };
  assert.deepEqual(selectIcon(chart), { topic: 'graficos', badge: 'llama' });
  assert.deepEqual(selectIcon({ name: 'Calidad de datos', description: 'Valida los registros' }),
    { topic: 'datos', badge: 'verificado' });
  assert.equal(selectIcon({ category: 'bioestadistica' }).topic, 'estadistica');
  assert.equal(selectIcon({ id: 'sin-tema' }).topic, 'informe');
  assert.deepEqual(renderIcon(chart), renderIcon(chart));
  assert.notDeepEqual(renderIcon(chart), renderIcon({ id: 'graficos' }));
});

test('los metadatos solo eligen motivos locales y no se interpretan como código o rutas', () => {
  const input = { id: 'mapas', card: { icono: 'vacunas' } };
  assert.equal(selectIcon(input).topic, 'vacunas');
  assert.deepEqual(renderIcon(input), renderIcon({ ...input, name: '<script>1</script>' }));
  for (const icono of ['../../otro', 'constructor', 'https://example.org/a.svg', null]) {
    assert.throws(() => renderIcon({ card: { icono } }), /icono/);
  }
});
