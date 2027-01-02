// 144 px on a transparent canvas, displayed at 48 px in both READMEs.
// All paths and fills are local. Never insert skill text or file paths into SVG.
const inks = {
  white: ['#ffffff','#f2f5fc','#dce7f7','#afc6e5','#789acb'],
  sky:   ['#a6f6ff','#72dbff','#43b9ff','#1c96f2','#1067cc'],
  aqua:  ['#7bfff6','#20f9e3','#03dfcc','#00afb6','#007ba0'],
  gold:  ['#fff889','#ffce1a','#ff8700','#ff4c00','#bf3400'],
  ember: ['#ffcf00','#ff9a00','#ff5a00','#ed3100','#be2800'],
  navy:  ['#399ef3','#0b6eda','#003baf','#002784','#001d6e']
};

function gradient([name, colors]) {
  return `<linearGradient id="${name}" x1="25%" y1="0%" x2="68%" y2="100%">
    <stop stop-color="${colors[0]}"/><stop offset=".18" stop-color="${colors[1]}"/>
    <stop offset=".73" stop-color="${colors[2]}"/><stop offset="1" stop-color="${colors[3]}"/>
  </linearGradient>`;
}

const definitions = `<defs>
  ${Object.entries(inks).map(gradient).join('')}
  <linearGradient id="tile" x2=".17" y2="1">
    <stop stop-color="#1674e2"/><stop offset=".32" stop-color="#013cad"/>
    <stop offset=".73" stop-color="#01298f"/><stop offset="1" stop-color="#021d79"/>
  </linearGradient>
  <radialGradient id="light" cx=".12" cy="0" r=".98">
    <stop stop-color="#1cafff"/><stop offset=".52" stop-color="#0086ff" stop-opacity=".27"/>
    <stop offset="1" stop-color="#0035ba" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="lip" x1=".23" y1="0" x2=".32" y2=".98">
    <stop stop-color="#aaf5ff"/><stop offset=".035" stop-color="#39b4ff"/>
    <stop offset=".17" stop-color="#0082ed" stop-opacity=".35"/>
    <stop offset=".7" stop-color="#001766" stop-opacity=".15"/>
    <stop offset="1" stop-color="#000b54" stop-opacity=".16"/>
  </linearGradient>
  <linearGradient id="gleam" x1="0" y1="0" x2=".55" y2="1">
    <stop stop-color="white" stop-opacity=".88"/><stop offset=".56" stop-color="white" stop-opacity=".13"/>
    <stop offset="1" stop-color="white" stop-opacity="0"/>
  </linearGradient>
  <filter id="shadow" x="-60%" y="-60%" width="230%" height="240%">
    <feGaussianBlur in="SourceAlpha" stdDeviation="2.6"/>
    <feOffset dx="1.1" dy="3.1" result="blur"/>
    <feFlood flood-color="#000d44" flood-opacity=".62"/>
    <feComposite in2="blur" operator="in"/>
    <feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
  </filter>
  <filter id="soft" x="-20%" y="-30%" width="140%" height="160%"><feGaussianBlur stdDeviation="2"/></filter>
</defs>`;

const outline = 'M43 7 H99 Q137 7 137 45 V100 Q137 138 99 138 H43 Q5 138 5 100 V45 Q5 7 43 7Z';
const tile = `
  <path d="${outline}" fill="#000e47" opacity=".36" filter="url(#soft)" transform="translate(0 2)"/>
  <path d="${outline}" fill="url(#tile)"/><path d="${outline}" fill="url(#light)"/>
  <path d="${outline}" fill="none" stroke="#00144d" stroke-width=".45"/>
  <path d="${outline}" fill="none" stroke="url(#lip)" stroke-width="3.7" transform="translate(2 2) scale(.972)"/>
  <path d="M14 26 Q20 10 43 10 H98 Q119 10 127 23" stroke="#a4f3ff" stroke-width="2.1" fill="none" opacity=".58" filter="url(#soft)"/>`;

const raised = body => `<g filter="url(#shadow)">${body}</g>`;
function face(tag, attributes, paint) {
  return `<${tag} ${attributes} fill="${inks[paint][4]}" transform="translate(.3 1.65)"/>
    <${tag} ${attributes} fill="url(#${paint})" stroke="url(#gleam)" stroke-width="1.3"/>`;
}
const box = (x,y,w,h,r,c) => face('rect',`x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"`,c);
const disk = (x,y,r,c) => face('circle',`cx="${x}" cy="${y}" r="${r}"`,c);
const path = (d,c) => face('path', `d="${d}"`, c);
const line = (d,w,c) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
const move = (transform,body) => `<g transform="${transform}">${body}</g>`;
const axes = () => raised(line('M27 35V106H111',8,'#a8c7e9') + line('M27 33V104H111',7,'#f5fbff'));
const dots = (points,c,r) => points.map(([x,y]) => disk(x,y,r,c)).join('');
const cross = (x,y,size,c) => move(`translate(${x} ${y}) scale(${size / 40})`,
  path('M-7 -16Q-7 -20 -3 -20H3Q7 -20 7 -16V-7H16Q20 -7 20 -3V3Q20 7 16 7H7V16Q7 20 3 20H-3Q-7 20 -7 16V7H-16Q-20 7 -20 3V-3Q-20 -7 -16 -7H-7Z',c));
const person = (x,y,scale,c) => move(`translate(${x} ${y}) scale(${scale})`, raised(
  path('M-23 40C-23 14 23 14 23 40V46Q23 52 17 52H-17Q-23 52 -23 46Z',c) + disk(0,0,15,c)));
const grid = (ys,xs,color) => ys.map(y => xs.map(x => box(x,y,16,10,3,color)).join('')).join('');

// Main silhouettes use the same warm-white, blue and turquoise materials as the bars.
const subjects = {
  video: () => raised(box(24,52,96,65,11,'white') + box(28,57,88,56,8,'navy')) +
    raised(box(24,51,96,15,3,'white') +
      [36,58,80,102].map(x => path(`M${x} 52h11l-9 13h-11Z`,'navy')).join('')) +
    move('rotate(-14 25 51)', raised(box(24,35,96,16,4,'white') +
      [29,51,73,95].map(x => path(`M${x} 36h11l9 14h-11Z`,'navy')).join(''))) +
    disk(29,51,5,'aqua'),

  graficos: () => raised(box(26,69,25,43,6,'white')) + raised(box(54.5,51,25,61,6,'sky')) + raised(box(83,33,27,79,6,'aqua')),

  mapa: () => raised(path('M22 48Q22 43 27 41L52 29V98L27 110Q22 112 22 107Z','white') +
    path('M52 29L82 42V111L52 98Z','sky') + path('M82 42L110 29Q115 27 115 33V96L82 111Z','aqua')) +
    line('M26 75L51 57L70 77L85 63L107 56',4,'#ffffffa0'),

  poblacion: () => person(41,52,.87,'sky') + person(93,52,.87,'aqua') + person(66,65,.92,'white'),

  brote: () => raised(line('M30 48L65 70L62 104M65 70L97 39M65 70L100 90M65 70L28 93',6,'#a8edff') +
    disk(30,48,11,'sky') + disk(28,93,9,'white') + disk(62,104,8,'aqua') +
    disk(97,39,13,'aqua') + disk(100,90,10,'sky') + disk(65,70,17,'white')),

  vigilancia: () => raised(disk(65,70,43,'sky') + disk(65,70,38,'navy') +
    '<circle cx="65" cy="70" r="24" fill="none" stroke="#78e4ff" stroke-width="3" opacity=".68"/>' +
    line('M29 70H101M65 35V105',2,'#6cd0f9') + path('M65 70L67 34Q86 35 95 49Z','aqua') +
    line('M65 70L96 48',4,'#ecffff') + disk(48,55,6,'white') + disk(55,88,5,'aqua') + disk(65,70,5,'white')),

  vacunas: () => raised(path('M66 24Q85 36 107 38V62Q107 95 66 116Q25 95 25 62V38Q47 36 66 24Z','white') +
    path('M66 34Q82 44 98 46V62Q98 88 66 105Q34 88 34 62V46Q50 44 66 34Z','aqua') + cross(66,67,38,'white')),

  salud: () => raised(path('M68 112C55 100 20 79 20 55C20 30 51 22 68 44C85 22 116 30 116 55C116 79 81 100 68 112Z','aqua') +
    line('M29 69H48L58 52L69 84L79 62L85 69H105',7,'#f7ffff')),

  tasas: () => raised(disk(42,47,17,'white') + disk(42,47,7,'navy') +
    line('M39 105L91 33',14,'#088ec2') + line('M39 103L91 31',13,'#21efdf') +
    line('M37 101L88 31',3,'#96fff2') + disk(80,86,15,'sky') + disk(80,86,6,'navy')),

  regresion: () => axes() + raised(line('M37 91L108 34',6,'#1ff0db') +
    dots([[40,73],[57,85],[61,56],[85,66],[91,33]],'sky',6) + dots([[44,90],[76,46],[104,49]],'white',5)),

  supervivencia: () => axes() + raised(line('M32 40H54V51H72V63H95V78H110',7,'#28f7dc') +
    line('M32 51H43V67H59V79H76V92H91',6,'#65cbff') +
    line('M53 45V57M80 57V69M48 61V73',3,'#ffffff')),

  metaanalisis: () => raised(line('M66 26V111',3,'#b3e4ff') +
    line('M26 39H79M47 62H108M28 84H72',5,'#f3f9ff') +
    box(37,31,16,16,3,'aqua') + box(72,52,20,20,4,'sky') + box(47,77,14,14,3,'aqua') +
    path('M33 105L62 95L91 105L62 115Z','white')),

  estadistica: () => raised(path('M18 102C47 102 41 31 68 31S89 102 118 102Z','sky') +
    path('M55 40Q68 22 81 40V102H55Z','aqua') + line('M18 102C47 102 41 31 68 31S89 102 118 102',5,'#e9ffff') +
    line('M20 104H115',6,'#eaf4ff')),

  datos: () => raised([74,52,30].map((y,i) => move(`translate(0 ${y})`,
    path('M25 11C25 -4 104 -4 104 11V28C104 47 25 47 25 28Z',['sky','aqua','sky'][i]) +
    disk(38,27,3,'white'))).join('') + face('ellipse','cx="64.5" cy="41" rx="39.5" ry="12"','white')),

  tabla: () => raised(box(23,31,87,78,10,'white') + box(24,31,85,19,8,'aqua') +
    grid([56,73,90],[31],'sky') + grid([56,73,90],[57,83],'sky') + box(57,73,16,10,3,'aqua')),

  calendario: () => raised(box(23,35,87,74,10,'white') + box(23,35,87,23,8,'sky') +
    box(39,25,10,22,5,'white') + box(83,25,10,22,5,'white') +
    dots([[40,72],[57,72],[74,72],[91,72],[40,91],[74,91]],'sky',5.4) + disk(57,91,7,'aqua')),

  calculadora: () => raised(box(31,23,69,91,12,'white') + box(38,31,55,23,5,'navy') +
    box(52,41,35,7,3,'aqua') + grid([62,78,94],[39,58,77],'sky') + box(77,62,16,26,4,'aqua')),

  evidencia: () => raised(path('M19 39Q42 29 66 43Q90 29 113 39V106Q90 97 66 110Q42 97 19 106Z','sky') +
    path('M23 32Q45 25 66 40V102Q47 90 23 97Z','white') +
    path('M66 40Q87 25 109 32V97Q85 90 66 102Z','white') +
    line('M66 42V100',3,'#a3c8ed') + line('M33 49L54 52M33 62L54 65M33 75L47 77M77 52L99 49M77 65L99 62',5,'#3cacf5') +
    path('M87 30L99 29V54L93 50L87 55Z','aqua')),

  informe: () => move('rotate(-7 65 70)',raised(box(32,28,72,86,8,'sky'))) +
    raised(box(37,25,67,86,8,'white') + box(46,36,30,9,4,'aqua') +
    line('M48 57H91M48 69H91M48 81H81M48 93H72',5,'#36a8ee'))
};

const accents = {
  reproducir: () => path('M60 76Q60 70 66 73L92 87Q98 90 92 93L66 107Q60 110 60 104Z','gold'),

  pin: () => path('M105 115C98 106 84 90 84 76A21 21 0 1 1 126 76C126 90 112 106 105 115Z','gold') +
    disk(105,76,9,'white'),

  verificado: () => path('M78 94Q74 90 79 85Q83 81 88 85L97 94L116 73Q121 68 126 73Q130 77 126 82L102 109Q97 114 92 109Z','gold'),

  alerta: () => path('M99 70Q104 61 110 70L128 104Q132 113 122 113H86Q76 113 81 104Z','gold') +
    box(101,78,7,17,3,'white') + disk(104.5,103,3.8,'white'),

  mas: () => cross(105,94,41,'gold'),

  destello: () => path('M102 63Q105 82 112 86Q117 89 128 91Q115 94 112 97Q106 100 102 118Q98 101 92 97Q87 94 76 91Q91 87 94 83Q99 78 102 63Z','gold') +
    path('M119 52Q121 62 130 63Q121 65 119 74Q117 65 108 63Q117 61 119 52Z','gold'),

  tendencia: () => path('M77 108L91 92Q94 89 98 92L104 97L115 85L107 84Q103 81 107 78L124 76Q128 76 127 81L125 98Q123 102 120 99L119 92L108 106Q104 110 100 107L95 102L84 115Q80 118 77 115Q74 112 77 108Z','gold'),

  lupa: () => raised(line('M108 100L121 113',12,'#ef5f00') + line('M108 98L121 111',10,'#ffb008')) +
    disk(95,86,22,'gold') + disk(95,86,15,'sky') +
    line('M85 86Q85 78 94 76',3.2,'#e6fcff'),

  lapiz: () => move('rotate(38 105 88)',
    path('M96 65Q96 59 102 59H108Q114 59 114 65V108L105 120L96 108Z','gold') +
    path('M96 106H114L105 120Z','white') + line('M97 73H113',4,'#f3fcff') + line('M101 77V103',3,'#fff68d')),

  llama: () => path('M102 65C118 73 115 84 115 89Q120 87 120 83C134 105 117 116 105 116C82 116 82 98 90 90C96 84 109 81 102 65Z','ember') +
    path('M103 88Q100 99 109 100Q115 97 114 93C124 112 105 119 98 113C89 106 95 97 103 88Z','gold')
};

export function artwork(topic, badge) {
  const symbol = subjects[topic]();
  const accent = raised(accents[badge]());
  return `<svg xmlns="http://www.w3.org/2000/svg" width="144" height="144" viewBox="0 0 144 144"
    stroke-linecap="round" stroke-linejoin="round">${definitions}${tile}${symbol}${accent}</svg>`;
}
