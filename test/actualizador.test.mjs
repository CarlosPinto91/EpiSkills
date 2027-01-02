import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { chatTarget, plan, manage } from '../actualizador/cli.mjs';
import { timer } from '../actualizador/timer.mjs';
import { parseSchedule, weekly } from '../actualizador/schedule.mjs';
import { catalog, sync, REPO } from '../actualizador/sync.mjs';

function sandbox(t) {
  const home = fs.mkdtempSync(path.join(os.tmpdir(), 'episkills-test-'));
  const project = path.join(home, 'Mis datos & salud');
  fs.mkdirSync(project);
  t.after(() => fs.rmSync(home, { recursive: true, force: true }));
  const job = plan(project, home);
  const file = (agent,name) => path.join(project, agent, 'skills',name,'SKILL.md');
  return { job, file, project, home };
}

function fixture(t) {
  const store = new Map();
  const tree = {sha:'a'.repeat(40), tree:[], truncated:false};
  const base = 'https://raw.githubusercontent.com/' + REPO + '/' + tree.sha + '/';
  const digest = s => createHash('sha1').update(s).digest('hex');
  const schedule = data => {
    tree.tree = tree.tree.filter(item => item.path !== 'horario.json');
    if (data === null) return;
    const buf = Buffer.from(typeof data === 'string' ? data : JSON.stringify(data));
    const sha = digest(Buffer.concat([Buffer.from('blob ' + buf.length + '\0'),buf]));
    tree.tree.push({path:'horario.json',type:'blob',mode:'100644',size:buf.length,sha});
    store.set(base+'horario.json',buf);
  };
  schedule({dia:'jueves',hora:'11:00'});
  const add = (name, text) => {
    const dir = 'skills/' + name;
    tree.tree = tree.tree.filter(item => !item.path.startsWith(dir));
    tree.tree.push({type:'tree',path:dir,sha:digest(text)});
    const md = '---\nname: ' + name + '\ndescription: Prueba\n---\n' + text;
    for (const [file,body] of [['SKILL.md',md],['references/dato.md',text]]) {
      const buf = Buffer.from(body);
      const full = dir + '/' + file;
      const sha = digest('blob ' + buf.length + '\0' + body);
      tree.tree.push({path:full,type:'blob',mode:'100644',size:buf.length,sha});
      store.set(base + full, buf);
    }
    return md;
  };
  t.mock.method(globalThis, 'fetch', async url => {
    if (url === 'https://api.github.com/repos/' + REPO + '/git/trees/main?recursive=1') return Response.json(tree);
    assert.ok(store.has(url), 'Ruta inesperada: ' + url);
    return new Response(store.get(url));
  });
  return { add, tree, schedule };
}

test('el comando corto reconoce la sesión de chat y evita elegir un destino ambiguo', () => {
  assert.equal(chatTarget({CODEX_THREAD_ID:'hilo'}),'codex');
  assert.equal(chatTarget({CODEX_SESSION_ID:'sesion'}),'codex');
  assert.equal(chatTarget({CLAUDECODE:'1'}),'claude');
  assert.equal(chatTarget({CLAUDE_CODE_SESSION_ID:'sesion'}),'claude');
  assert.equal(chatTarget({CODEX_THREAD_ID:'hilo', CLAUDECODE:'1'}),undefined);
  assert.equal(chatTarget({}),undefined);
});

test('el comando corto desde dos chats instala el catálogo y comparte una sola tarea', async t => {
  const { job, file } = sandbox(t);
  const { add } = fixture(t);
  const calls = [];
  const schedule = (j,enabled) => calls.push([j.schedule,enabled]);
  const original = process.env;
  const tty = Object.getOwnPropertyDescriptor(process.stdin,'isTTY');
  t.after(() => {
    process.env = original;
    if (tty) Object.defineProperty(process.stdin,'isTTY',tty);
    else delete process.stdin.isTTY;
  });
  Object.defineProperty(process.stdin,'isTTY',{value:false,configurable:true});
  process.env = {};
  add('tasas','ejemplo');
  await assert.rejects(manage(job,'activar',undefined,schedule),/Elige/);
  assert.ok(!fs.existsSync(job.folder));
  process.env = { CLAUDECODE:'1' };
  await manage(job,'activar',undefined,schedule);
  assert.ok(fs.existsSync(file('.claude','tasas')));
  assert.ok(!fs.existsSync(file('.agents','tasas')));
  process.env = { CODEX_THREAD_ID:'hilo' };
  await manage(job,'activar',undefined,schedule);
  const config = () => JSON.parse(fs.readFileSync(path.join(job.folder,'config.json'),'utf8'));
  assert.deepEqual(config().agents,['codex','claude']);
  assert.ok(fs.existsSync(file('.agents','tasas')));
  await manage(job,'activar','claude',schedule);
  assert.deepEqual(config().agents,['claude']);
  assert.deepEqual(calls,[['Thu 11:00',true]]);
});

test('dos agentes, una tarea, publicaciones nuevas, cambios locales y baja sin borrar', async t => {
  const { job, file } = sandbox(t);
  const { add } = fixture(t);
  const calls = [];
  const scheduler = (j,enabled) => calls.push(enabled);
  const initial = add('tasas','primera');
  await manage(job,'activar','ambos',scheduler);
  await manage(job,'activar','ambos',scheduler);
  assert.deepEqual(calls,[true]);
  assert.equal(fs.readFileSync(file('.claude','tasas'),'utf8'),initial);
  assert.ok(fs.existsSync(job.entry));
  fs.writeFileSync(file('.agents','tasas'),'edición');
  const v2 = add('tasas','revisión');
  const fresh = add('mapas','primera versión');
  await manage(job,'tarea');
  assert.equal(fs.readFileSync(file('.agents','tasas'),'utf8'),'edición');
  assert.equal(fs.readFileSync(file('.claude','tasas'),'utf8'),v2);
  for (const tool of ['.agents','.claude']) assert.equal(fs.readFileSync(file(tool,'mapas'),'utf8'),fresh);
  await manage(job,'desactivar',null,scheduler);
  assert.deepEqual(calls,[true,false]);
  add('otra','otra');
  await manage(job,'tarea');
  assert.ok(!fs.existsSync(file('.agents','otra')));
  assert.ok(fs.existsSync(file('.claude','mapas')));
});

test('instalar citas comparte la selección en ambos agentes sin crear una suscripción', async t => {
  const { job, file } = sandbox(t);
  const { add } = fixture(t);
  const names = ['verify-refs', 'fulltext-retrieval', 'self-review'];
  const noTask = () => assert.fail('No debe registrar una tarea');
  add('otra','otra');
  for (const name of names) add(name,'ejemplo');
  await manage(job,'instalar','citas',noTask);
  for (const dir of ['.agents','.claude']) {
    for (const name of names) assert.ok(fs.existsSync(file(dir,name)));
    assert.ok(!fs.existsSync(file(dir,'otra')));
  }
  assert.ok(!fs.existsSync(path.join(job.folder,'config.json')));
  assert.ok(!fs.existsSync(job.entry));
  fs.writeFileSync(file('.agents','verify-refs'),'edición local');
  const newer = add('verify-refs','revisión');
  await manage(job,'instalar','citas',noTask);
  assert.equal(fs.readFileSync(file('.agents','verify-refs'),'utf8'),'edición local');
  assert.equal(fs.readFileSync(file('.claude','verify-refs'),'utf8'),newer);
});

test('instalar rechaza selecciones incompletas antes de tocar el proyecto', async t => {
  const { job, project } = sandbox(t);
  const { add } = fixture(t);
  add('verify-refs','primera');
  await assert.rejects(manage(job,'instalar','citas'),/fulltext-retrieval, self-review/);
  await assert.rejects(manage(job,'instalar','no-existe'),/no-existe/);
  await assert.rejects(manage(job,'instalar','..\/fuera'),/instalar/);
  assert.deepEqual(fs.readdirSync(project),[]);
});

test('instalar una skill o el catálogo respeta la configuración semanal anterior', async t => {
  const { job, file } = sandbox(t);
  const { add } = fixture(t);
  add('tasas','primera');
  await manage(job,'activar','codex',()=>{});
  const settings = path.join(job.folder,'config.json');
  const before = fs.readFileSync(settings,'utf8');
  const noTask = () => assert.fail('No debe modificar la tarea existente');
  add('mapas','mapa');
  await manage(job,'instalar','mapas',noTask);
  assert.ok(fs.existsSync(file('.claude','mapas')));
  assert.ok(!fs.existsSync(file('.claude','tasas')));
  await manage(job,'instalar',undefined,noTask);
  for (const dir of ['.agents','.claude']) {
    for (const skill of ['tasas','mapas']) assert.ok(fs.existsSync(file(dir,skill)));
  }
  assert.equal(fs.readFileSync(settings,'utf8'),before);
});

test('cada selección escribe solo en el agente elegido', async t => {
  const { add } = fixture(t);
  add('tasas','una');
  for (const [target,dir,other] of [['codex','.agents','.claude'],['claude','.claude','.agents']]) {
    const { job, file } = sandbox(t);
    await manage(job,'activar',target,()=>{});
    assert.ok(fs.existsSync(file(dir,'tasas')));
    assert.ok(!fs.existsSync(file(other,'tasas')));
  }
});

test('adopta una copia previa de skills con CRLF y protege otros orígenes', async t => {
  const { job, file, project } = sandbox(t);
  const { add } = fixture(t);
  const first=add('tasas','original');
  const dir = path.dirname(file('.agents','tasas'));
  fs.mkdirSync(path.join(dir,'references'), { recursive:true });
  fs.writeFileSync(path.join(dir,'SKILL.md'), first.replaceAll('\n','\r\n'));
  fs.writeFileSync(path.join(dir,'references','dato.md'),'original');
  const hash=createHash('sha256').update('SKILL.md\0'+Buffer.byteLength(first)+'\0'+first)
    .update('references/dato.md\0'+'8\0original').digest('hex');
  fs.writeFileSync(path.join(project,'skills-lock.json'),JSON.stringify({version:2,skills:{
    tasas:{source:REPO,computedHash:hash}, mapas:{source:'otro/autor'}
  }}));
  const next=add('tasas','revisión');
  add('mapas','de otra fuente');
  await manage(job,'activar','codex',()=>{});
  assert.equal(fs.readFileSync(file('.agents','tasas'),'utf8'),next);
  assert.ok(!fs.existsSync(file('.agents','mapas')));
});

test('un archivo incompleto o una caída de red conservan la versión anterior', async t => {
  const { job, file, project } = sandbox(t);
  const { add,tree } = fixture(t);
  const initial=add('prueba','una');
  await manage(job,'activar','codex',()=>{});
  add('prueba','otra');
  tree.tree.at(-1).sha = '0'.repeat(40);
  const report=await sync({project,agents:['codex']},job.folder);
  assert.equal(report.errors.length,1);
  await assert.rejects(manage(job,'tarea',null,null,async()=>{throw Error('sin red')}),/incompleta/);
  assert.equal(fs.readFileSync(file('.agents','prueba'),'utf8'),initial);
});

test('rechaza rutas peligrosas, enlaces y catálogos truncados',async t=>{
  const {add,tree}=fixture(t);
  add('tasas','una');
  const f=tree.tree.at(-1);
  for (const p of ['../dato','aux.txt','foo\\bar','bad:ads','/dato','.git/config']) {
    f.path='skills/tasas/'+p;
    await assert.rejects(catalog(),/no admitido/);
  }
  f.path='skills/tasas/file';
  f.mode='120000';
  await assert.rejects(catalog(),/no admitido/);
  tree.truncated=true;
  await assert.rejects(catalog(),/incompleto/);
});

test('no atraviesa un enlace de proyecto ni reemplaza carpetas propias',async t=>{
  const {home,project,job,file}=sandbox(t);
  const {add}=fixture(t);
  add('mapas','uno');
  fs.mkdirSync(job.folder,{recursive:true});
  fs.mkdirSync(path.dirname(file('.claude','mapas')),{recursive:true});
  fs.writeFileSync(file('.claude','mapas'),'mío');
  fs.symlinkSync(home,path.join(project,'.agents'),process.platform==='win32'?'junction':'dir');
  const report=await sync({project,agents:['codex','claude']},job.folder);
  assert.equal(report.errors.length,1);
  assert.equal(report.skipped.length,1);
  assert.equal(fs.readFileSync(file('.claude','mapas'),'utf8'),'mío');
  assert.ok(!fs.existsSync(path.join(home,'skills')));
});

test('si cambian el destino por un enlace durante la descarga, no escribe fuera del proyecto',async t=>{
  const {home,project,job}=sandbox(t);
  const {add}=fixture(t);
  add('mapas','uno');
  const original=globalThis.fetch;
  const dir=path.join(project,'.agents','skills');
  fs.mkdirSync(job.folder,{recursive:true});
  let changed=false;
  t.mock.method(globalThis,'fetch',async url=>{
    if (!changed && url.startsWith('https://raw.githubusercontent.com/') && url.includes('/skills/')) {
      fs.rmdirSync(dir);
      fs.symlinkSync(home,dir,process.platform==='win32'?'junction':'dir');
      changed=true;
    }
    return original(url);
  });
  const report=await sync({project,agents:['codex']},job.folder);
  assert.ok(changed);
  assert.match(report.errors[0],/destino/);
  assert.ok(!fs.existsSync(path.join(home,'mapas')));
});

test('si el programador falla, no anuncia una activación ni cambia el proyecto',async t=>{
  const {job,file}=sandbox(t);
  fixture(t).add('tasas','una');
  await assert.rejects(manage(job,'activar','ambos',()=>{throw Error('sin servicio')}),/sin servicio/);
  assert.ok(!fs.existsSync(path.join(job.folder,'config.json')));
  assert.ok(!fs.existsSync(file('.agents','tasas')));
});

test('al activar de nuevo sustituye el horario anterior una sola vez y conserva las ediciones',async t=>{
  const {job,file}=sandbox(t);
  fixture(t).add('mapas','uno');
  const config=path.join(job.folder,'config.json');
  fs.mkdirSync(job.folder,{recursive:true});
  fs.writeFileSync(config,JSON.stringify({project:job.project,enabled:true,node:job.node,agents:['codex']}));
  fs.mkdirSync(path.dirname(file('.agents','mapas')),{recursive:true});
  fs.writeFileSync(file('.agents','mapas'),'local');
  const calls=[];
  const schedule=(j,enabled)=>calls.push([enabled,Boolean(j.legacy)]);
  await assert.rejects(manage(job,'activar','ambos',schedule,async()=>{throw Error('sin red')}),/sin red/);
  assert.deepEqual(calls,[]);
  await assert.rejects(manage(job,'activar','ambos',()=>{throw Error('tarea ajena')}),/tarea ajena/);
  assert.equal(JSON.parse(fs.readFileSync(config,'utf8')).enabled,true);
  await manage(job,'activar','ambos',schedule);
  await manage(job,'activar','ambos',schedule);
  assert.deepEqual(calls,[[false,true],[true,false]]);
  assert.equal(JSON.parse(fs.readFileSync(config,'utf8')).schedule,'Thu 11:00');
  assert.equal(fs.readFileSync(file('.agents','mapas'),'utf8'),'local');
  assert.ok(fs.existsSync(file('.claude','mapas')));
  await manage(job,'desactivar',undefined,schedule);
  assert.deepEqual(calls.at(-1),[false,false]);
});

test('el horario publicado en el repositorio es válido',()=>{
  const data=fs.readFileSync(new URL('../horario.json',import.meta.url));
  assert.ok(data.length <= 1024);
  weekly(parseSchedule(JSON.parse(data.toString('utf8'))));
});

test('solo se admiten un día de la semana y una hora local válida',()=>{
  for (const [index,dia] of ['domingo','lunes','martes','miércoles','jueves','viernes','sábado'].entries()) {
    const value=weekly(parseSchedule({dia,hora:'00:09'}));
    assert.deepEqual([value.index,value.hour,value.minute],[index,0,9]);
  }
  assert.equal(parseSchedule({dia:'SABADO',hora:'23:59'}),'Sat 23:59');
  for (const hora of ['12:00\n','3:00','24:00','09:60','* * * * *',7,null]) {
    assert.throws(()=>parseSchedule({dia:'lunes',hora}));
  }
  assert.throws(()=>weekly('Sun 10:00\nExecStart=otro'));
});

test('una tarea semanal adopta un cambio de GitHub sin reinstalar ni tocar los destinos',async t=>{
  const {job,file}=sandbox(t);
  const {add,schedule}=fixture(t);
  schedule({dia:'sábado',hora:'08:05'});
  add('tasas','una');
  const calls=[];
  const run=(j,on)=>calls.push([on,j.previous,j.schedule]);
  await manage(job,'activar','codex',run);
  const read=()=>JSON.parse(fs.readFileSync(path.join(job.folder,'config.json'),'utf8'));
  assert.equal(read().schedule,'Sat 08:05');
  assert.ok(fs.existsSync(path.join(job.folder,'schedule.mjs')));
  schedule({dia:'domingo',hora:'18:45'});
  add('mapas','nueva');
  await manage(job,'tarea',null,run);
  await manage(job,'tarea',null,run);
  assert.deepEqual(calls,[[true,undefined,'Sat 08:05'],[true,'Sat 08:05','Sun 18:45']]);
  assert.equal(read().schedule,'Sun 18:45');
  assert.ok(fs.existsSync(file('.agents','mapas')));
  assert.ok(!fs.existsSync(file('.claude','mapas')));
  schedule({dia:'lunes',hora:'00:00'});
  await manage(job,'actualizar',null,run);
  await manage(job,'desactivar',null,run);
  assert.deepEqual(calls.slice(-2),[[true,'Sun 18:45','Mon 00:00'],[false,undefined,'Mon 00:00']]);
  await manage(job,'tarea',null,run);
  assert.equal(calls.length,4);
});

test('un horario ausente, corrupto o inseguro no impide la sincronización',async t=>{
  const {job,file}=sandbox(t);
  const {add,schedule,tree}=fixture(t);
  schedule({dia:'viernes',hora:'02:15'});
  add('tasas','una');
  const calls=[];
  const run=j=>calls.push(j.schedule);
  await manage(job,'activar','codex',run);
  add('mapas','nueva');
  for (const data of [null,'{','x'.repeat(1025),{dia:'todos',hora:'02:15'},
    {dia:'jueves',hora:'11:00',comando:'otro'},{dia:'lunes',hora:'24:00'}]) {
    schedule(data);
    await manage(job,'tarea',null,run);
    assert.ok(JSON.parse(fs.readFileSync(path.join(job.folder,'ultima.json'),'utf8')).scheduleWarning);
  }
  schedule({dia:'martes',hora:'04:55'});
  tree.tree.at(-1).sha='0'.repeat(40);
  await manage(job,'tarea',null,run);
  assert.deepEqual(calls,['Fri 02:15']);
  assert.ok(fs.existsSync(file('.agents','mapas')));
  const config=JSON.parse(fs.readFileSync(path.join(job.folder,'config.json'),'utf8'));
  assert.equal(config.schedule,'Fri 02:15');
});

test('la instalación semanal fija se migra una vez y reintenta un cambio fallido',async t=>{
  const {job}=sandbox(t);
  const {add,schedule}=fixture(t);
  add('mapas','una');
  fs.mkdirSync(job.folder,{recursive:true});
  const config=path.join(job.folder,'config.json');
  const read=()=>JSON.parse(fs.readFileSync(config,'utf8'));
  fs.writeFileSync(config,JSON.stringify({project:job.project,enabled:true,node:job.node,agents:['codex'],schedule:'Thu 11:00'}));
  const calls=[];
  const run=(j,on)=>calls.push([on,Boolean(j.fixed),j.schedule]);
  await manage(job,'activar','codex',run);
  await manage(job,'activar','codex',run);
  assert.deepEqual(calls,[[false,true,'Thu 11:00'],[true,false,'Thu 11:00']]);
  assert.equal(read().followSchedule,true);
  schedule({dia:'martes',hora:'09:30'});
  await assert.rejects(manage(job,'tarea',null,()=>{throw Error('fallo de prueba')}),/incompleta/);
  assert.equal(read().schedule,'Thu 11:00');
  await manage(job,'tarea',null,run);
  assert.equal(read().schedule,'Tue 09:30');
});

test('los jueves a las 11 en hora local para Windows, macOS y Linux sin registrar tareas reales', t=>{
  const {job,home}=sandbox(t);
  const calls=[];
  const run=(...args)=>calls.push(args);
  for (const platform of ['win32','darwin','linux']) {
    const j={...job,platform,uid:501,xdg:path.join(home,'config'),node:'/un lugar/Código & datos/node'};
    timer(j,true,run);
    if (platform==='win32') {
      assert.match(calls.at(-1)[1].at(-1),/-Weekly -WeeksInterval 1 -DaysOfWeek/);
      const {EPI_DAY,EPI_HOUR,EPI_MINUTE}=calls.at(-1)[2];
      assert.deepEqual([EPI_DAY,EPI_HOUR,EPI_MINUTE],['4','11','0']);
      assert.equal(calls.at(-1)[2].EPI_LEGACY,'0');
      assert.equal(calls.at(-1)[2].EPI_FILE,job.entry);
    } else if(platform==='darwin') {
      const file=calls.at(-1)[1].at(-1);
      assert.match(fs.readFileSync(calls.at(-2)[1].at(-1),'utf8'),/Código &amp; datos/);
      assert.match(fs.readFileSync(file,'utf8'),/kickstart/);
      assert.ok(fs.readFileSync(file,'utf8').includes('<key>Weekday</key><integer>4</integer><key>Hour</key><integer>11</integer><key>Minute</key><integer>0</integer>'));
    } else {
      const p=path.join(j.xdg,'systemd','user',job.label);
      assert.ok(fs.readFileSync(p+'.timer','utf8').includes('OnCalendar=Thu *-*-* 11:00:00\n'));
      assert.match(fs.readFileSync(p+'.service','utf8'),/ExecStart="\/un lugar/);
    }
    const next={...j,schedule:'Sun 00:07'};
    const change={...next,previous:'Thu 11:00'};
    if (platform==='win32') {
      timer(change,true,run);
      const {EPI_DAY,EPI_HOUR,EPI_MINUTE,EPI_ACTION}=calls.at(-1)[2];
      assert.deepEqual([EPI_DAY,EPI_HOUR,EPI_MINUTE,EPI_ACTION],['0','0','7','retime']);
      assert.match(calls.at(-1)[1].at(-1),/Set-ScheduledTask/);
    } else {
      const mac=platform==='darwin';
      const file=mac ? calls.at(-1)[1].at(-1) : path.join(j.xdg,'systemd','user',job.label+'.timer');
      const orig=fs.readFileSync(file,'utf8');
      let fail=true;
      assert.throws(()=>timer(change,true,(exe,args)=>{
        if (fail && args.includes(mac?'bootstrap':'restart')) {fail=false; throw Error('fallo de prueba');}
      }),/fallo de prueba/);
      assert.equal(fs.readFileSync(file,'utf8'),orig);
      timer(change,true,run);
      const result=fs.readFileSync(file,'utf8');
      assert.ok(result.includes(mac ? '<key>Weekday</key><integer>0</integer><key>Hour</key><integer>0</integer><key>Minute</key><integer>7</integer>' : 'OnCalendar=Sun *-*-* 00:07:00'));
      assert.ok(calls.at(-1)[1].includes(mac?'bootstrap':'restart'));
    }
    timer(next,false,run);
  }
  assert.ok(calls.some(c=>c[1].includes('bootout')));
  assert.ok(calls.some(c=>c[1].includes('disable')));
  assert.ok(calls.some(c=>c[2]?.EPI_ACTION==='off'));
});

test('reconoce las definiciones de la versión anterior solo al dar de baja',t=>{
  const {job,home}=sandbox(t);
  const calls=[];
  const run=(...args)=>calls.push(args);
  for (const platform of ['win32','darwin','linux']) {
    const j={...job,platform,uid:501,xdg:path.join(home,'config'),legacy:true};
    timer(j,true,run);
    if (platform==='win32') {
      assert.equal(calls.at(-1)[2].EPI_LEGACY,'0');
      timer(j,false,run);
      assert.equal(calls.at(-1)[2].EPI_LEGACY,'1');
      continue;
    }
    const mac=platform==='darwin';
    const file=mac ? calls.at(-1)[1].at(-1) : path.join(j.xdg,'systemd','user',job.label+'.timer');
    let weekly=fs.readFileSync(file,'utf8');
    if (mac) {
      // The old launch agent ran the CLI directly.
      const worker=fs.readFileSync(calls.at(-2)[1].at(-1),'utf8');
      weekly=weekly.replace(/<array>.*<\/array>/,()=>worker.match(/<array>.*<\/array>/)[0]);
      fs.writeFileSync(file,weekly);
    }
    const count=calls.length;
    assert.throws(()=>timer(j,false,run),/modificado/);
    assert.equal(calls.length,count);
    assert.equal(fs.readFileSync(file,'utf8'),weekly);
    const daily=mac ? weekly.replace('<key>Weekday</key><integer>4</integer><key>Hour</key><integer>11</integer>','<key>Hour</key><integer>10</integer>')
      : weekly.replace('Thu *-*-* 11:00:00\nAccuracySec=1s','*-*-* 10:00:00');
    assert.notEqual(daily,weekly);
    fs.writeFileSync(file,daily);
    timer(j,false,run);
    assert.ok(!fs.existsSync(file));
  }
});
