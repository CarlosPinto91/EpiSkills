import { Resvg } from '@resvg/resvg-js';
import { artwork } from './estilo-iconos.mjs';

// Specific methods precede broad topics to break ties. Match whole words in
// Spanish or English. Only the internal identifiers ever reach the renderer.
const topics = [
  ['video',        /videos?|videoclips?|animacion(?:es)?|animations?|motion graphics/, 'reproducir'],
  ['mapa',         /mapas?|mapea\w*|mapeo|maps?|mapping|geogra\w*|geocod\w*|geoespacial\w*|geospatial|espacial\w*|spatial|cartograf\w*|choropleth|coroplet\w*|gis|sig/, 'pin'],
  ['metaanalisis', /meta ?anali\w*|meta ?analy\w*|forest ?plots?|diagrama de bosque|heterogene\w*|efectos (?:fijos|aleatorios)/, 'lupa'],
  ['supervivencia',/supervivencia|sobrevida|survival|kaplan meier|cox|hazard ratios?|tiempo al evento|time to event/, 'lupa'],
  ['regresion',    /regresi\w*|regress\w*|correla\w*|correlaci\w*|scatter\w*|dispersion|modelos? (?:lineales?|logistic\w*)|predic\w*/, 'tendencia'],
  ['vacunas',      /vacun\w*|vaccin\w*|inmuniza\w*|immuni[zs]\w*|immunit\w*|inmunidad/, 'verificado'],
  ['poblacion',    /poblaci\w*|population\w*|muestr\w*|sample siz\w*|sampling|cohort\w*|demogra\w*|censos?|census|encuestas?|surveys?/, 'mas'],
  ['vigilancia',   /vigilancia|surveillance|alertas?|alerts?|monitore\w*|monitoring|canal endemico|endemic channel|deteccion temprana/, 'alerta'],
  ['brote',        /brotes?|outbreaks?|contactos?|contact tracing|contagio\w*|transmi\w*|infecci\w*|infect\w*|clusters?|epidemias?|pandem\w*/, 'lupa'],
  ['tasas',        /tasas?|rates?|incidenc\w*|prevalen\w*|mortal\w*|letalidad|morbilidad|riesgos?|risks?|odds ratios?|razones|proporci\w*|porcent\w*|percent\w*|sensibili\w*|especifici\w*/, 'tendencia'],
  ['evidencia',    /eviden\w*|bibliogra\w*|literatu\w*|articulos?|papers?|pubmed|medline|prisma|systematic reviews?|revis\w* sistematic\w*|referenc\w*|citas|citations?|doi/, 'lupa'],
  ['calendario',   /calend\w*|cronogram\w*|semanas? epidemiologic\w*|epiweeks?|fechas?|dates?|series? (?:de tiempo|temporal\w*)|time series|temporali\w*|estacional\w*/, 'verificado'],
  ['tabla',        /tablas?|tables?|tabul\w*|excel|hojas? de calculo|spreadsheet\w*|crosstabs?|csv|xlsx/, 'verificado'],
  ['datos',        /limpi\w*|clean\w*|depura\w*|deduplic\w*|duplicad\w*|missing (?:data|values)|faltantes?|imputa\w*|bases? de datos|data ?bases?|datasets?|sql|data quality|calidad de (?:los )?datos|validacion de datos|anonimi\w*|anonymi\w*/, 'destello'],
  ['graficos',     /grafic\w*|chart\w*|plot\w*|ggplot\w*|dataviz|viz|visuali[zs]\w*|figuras?|figures?|tableros?|dashboards?|histogram\w*|diagram\w*/, 'tendencia'],
  ['estadistica',  /estadisti\w*|statisti\w*|intervalos? de confianza|confidence intervals?|distribu\w*|hipotesis|hypothes\w*|anova|bayes\w*|bootstrap\w*|pruebas? de|t test|p value|valor p|probabili\w*|desviacion|varianza/, 'lupa'],
  ['calculadora',  /calcula\w*|comput\w*|estimad\w*|estimaci\w*|estimat\w*|formulas?|indicadores?|indices?/, 'mas'],
  ['informe',      /informe\w*|report\w*|manuscri\w*|document\w*|redac\w*|escri\w*|writ\w*|protocolo\w*|protocol\w*|resumen\w*|summari\w*|abstract\w*|guias?/, 'lapiz'],
  ['salud',        /salud|health|hospital\w*|clinic\w*|medic\w*|paciente\w*|patient\w*|diagnos\w*|prevencion|prevention|sintomas?|symptoms?/, 'mas']
].map(([id, words, badge]) => ({ id, match: new RegExp('\\b(?:' + words.source + ')\\b'), badge }));

const normalize = value => String(value ?? '').slice(0, 2048).normalize('NFD').replace(/\p{M}/gu, '')
  .toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

export function selectIcon({ id, name, description, category, example, card = {} }) {
  const title = normalize([id, name].join(' '));
  const brief = normalize(card.descripcion);
  const detail = normalize(description);
  const fields = [[title, 20], [brief, 10], [detail, 5], [normalize(card.ejemplo ?? example), 2], [normalize(category), 1]];
  let chosen;
  if (card.icono !== undefined) {
    chosen = topics.find(t => t.id === card.icono);
    if (!chosen) throw Error('Revisa el campo icono en la ficha de ' + id);
  } else {
    let best = 0;
    for (const topic of topics) {
      let score = 0;
      for (const [field, weight] of fields) {
        const pos = field.search(topic.match);
        if (pos >= 0) score += weight + 1 / (pos + 4);
      }
      if (['calculadora', 'informe', 'salud'].includes(topic.id)) score *= 0.6;
      if (score > best) { chosen = topic; best = score; }
    }
    const defaults = { epidemiologia: 'brote', bioestadistica: 'estadistica', 'salud-publica': 'salud' };
    chosen ??= topics.find(t => t.id === defaults[category]) ?? topics.find(t => t.id === 'informe');
  }

  const action = [title, brief, detail.slice(0, 180)].join(' ');
  let badge = chosen.badge;
  if (chosen.id === 'graficos' && /\b(roast|critic\w*|audit\w*|revis\w*|review\w*)\b/.test(action)) badge = 'llama';
  else if (chosen.id !== 'mapa' && chosen.id !== 'video') {
    if (/\b(limpi\w*|clean\w*|depur\w*|deduplic\w*)\b/.test(action)) badge = 'destello';
    else if (/\b(valid\w*|verific\w*|check\w*|audit\w*|evalua\w*)\b/.test(action)) badge = 'verificado';
    else if (/\b(busc\w*|search\w*|explor\w*|revis\w*|review\w*)\b/.test(action)) badge = 'lupa';
  }
  return { topic: chosen.id, badge };
}

export function renderIcon(input) {
  const { topic, badge } = selectIcon(input);
  return new Resvg(artwork(topic, badge), { font: { loadSystemFonts: false } }).render().asPng();
}
