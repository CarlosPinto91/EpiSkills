import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { DEFAULT_SCHEDULE, weekly } from './schedule.mjs';

// Windows receives both paths as data. No shell interpolation of project names.
export const windowsTask = String.raw`$ErrorActionPreference = 'Stop'
$name = $env:EPI_NAME
$description = "EpiSkills - sincronización semanal ($name)"
if ($env:EPI_ACTION -eq 'off' -and $env:EPI_LEGACY -eq '1') { $description = "EpiSkills - sincronización diaria ($name)" }
$found = Get-ScheduledTask -TaskPath '\' | Where-Object { $_.TaskName -eq $name }
if ($found -and $found.Description -ne $description) { throw 'Ya existe una tarea ajena con ese nombre.' }
if ($env:EPI_ACTION -eq 'off') {
  if ($found) { Unregister-ScheduledTask -TaskPath '\' -TaskName $name -Confirm:$false }
  exit 0
}
$action = New-ScheduledTaskAction -Execute $env:EPI_NODE -Argument ('"' + $env:EPI_FILE + '" tarea')
$at = [DateTime]::Today.AddHours([int]$env:EPI_HOUR).AddMinutes([int]$env:EPI_MINUTE)
$trigger = New-ScheduledTaskTrigger -Weekly -WeeksInterval 1 -DaysOfWeek ([DayOfWeek][int]$env:EPI_DAY) -At $at
# A boundary without an offset follows the computer's local time zone.
$trigger.StartBoundary = $at.ToString('s', [Globalization.CultureInfo]::InvariantCulture)
if ($env:EPI_ACTION -eq 'retime') {
  if (!$found -or $found.Actions.Count -ne 1 -or $found.Actions[0].Execute -ne $action.Execute -or $found.Actions[0].Arguments -ne $action.Arguments) {
    throw 'La tarea local ya no coincide con EpiSkills.'
  }
  Set-ScheduledTask -TaskPath '\' -TaskName $name -Trigger $trigger | Out-Null
  exit 0
}
$settings = New-ScheduledTaskSettingsSet -StartWhenAvailable -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries -ExecutionTimeLimit (New-TimeSpan -Minutes 15)
$me = [Security.Principal.WindowsIdentity]::GetCurrent().Name
$principal = New-ScheduledTaskPrincipal -UserId $me -LogonType Interactive -RunLevel Limited
Register-ScheduledTask -TaskPath '\' -TaskName $name -Description $description -Action $action -Trigger $trigger -Principal $principal -Settings $settings -Force | Out-Null`;

const xml = s => s.replaceAll('&', '&amp;').replaceAll('<','&lt;').replaceAll('>', '&gt;');
const unitArg = s => '"' + s.replaceAll('\\','\\\\').replaceAll('"','\\"')
  .replaceAll('%','%%').replaceAll('$',() => '$$') + '"';

function checkFile(file, data) {
  const stat = fs.lstatSync(file, { throwIfNoEntry: false });
  if (stat && (!stat.isFile() || fs.readFileSync(file, 'utf8') !== data)) {
    throw Error('Se conserva el archivo modificado ' + file);
  }
  return stat;
}

function managedFile(file, data, enabled) {
  const stat = checkFile(file, data);
  if (enabled && !stat) fs.writeFileSync(file, data, { flag: 'wx', mode: 0o600 });
  if (!enabled && stat) fs.unlinkSync(file);
}

function replaceSchedule(file, before, after, reload) {
  function replace(expected, next) {
    if (!checkFile(file, expected)) throw Error('Falta la tarea de EpiSkills.');
    const tmp = file + '.' + process.pid + '.tmp';
    fs.writeFileSync(tmp, next, { flag: 'wx', mode: 0o600 });
    try { fs.renameSync(tmp, file); }
    catch (err) { fs.unlinkSync(tmp); throw err; }
  }
  replace(before, after);
  try { reload(); }
  catch (err) {
    replace(after, before);
    try { reload(); }
    catch { throw Error('Se restauró el archivo anterior. Comprueba la tarea de EpiSkills en tu equipo.'); }
    throw err;
  }
}

function command(exe, args, vars = {}) {
  return execFileSync(exe, args, {
    windowsHide: true, timeout: 30000, env: { ...process.env, ...vars },
    encoding: 'utf8', stdio: ['ignore','pipe','pipe']
  });
}

export function timer(job, enabled, run = command) {
  const { platform, node, entry, home, label, uid } = job;
  // The old definitions are used only to identify and remove a v1.0 task.
  const legacy = !enabled && job.legacy;
  const current = weekly(job.schedule ?? DEFAULT_SCHEDULE);
  const previous = enabled && job.previous ? weekly(job.previous) : null;
  if (/[\r\n\0]/.test(node + entry)) throw Error('Ruta no válida.');
  if (platform === 'win32') {
    const shell = path.join(process.env.SystemRoot || 'C:\\Windows', 'System32', 'WindowsPowerShell', 'v1.0', 'powershell.exe');
    run(shell, ['-NoProfile','-NonInteractive','-Command',windowsTask], {
      EPI_ACTION: previous ? 'retime' : enabled ? 'on' : 'off', EPI_LEGACY: legacy ? '1' : '0',
      EPI_DAY: String(current.index), EPI_HOUR: String(current.hour), EPI_MINUTE: String(current.minute),
      EPI_NODE: node, EPI_FILE: entry, EPI_NAME: label
    });
    return;
  }
  if (platform === 'darwin') {
    const dir = path.join(home, 'Library', 'LaunchAgents');
    const domain = 'gui/' + uid;
    const dest = path.join(dir, label + '.plist');
    const worker = label + '-sync';
    const workerFile = path.join(dir, worker + '.plist');
    // launchd terminates a job on bootout. Keep the running sync independent
    // of the calendar agent it may need to reload.
    const direct = !enabled && (legacy || job.fixed);
    const args = [node, entry, 'tarea'];
    const trigger = ['/bin/launchctl', 'kickstart', domain + '/' + worker];
    const plist = (name, argv, when) => {
      const lines = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<plist version="1.0"><dict>',
        '<key>Label</key><string>' + name + '</string>',
        '<key>ProgramArguments</key><array>' + argv.map(s => '<string>' + xml(s) + '</string>').join('') + '</array>'
      ];
      if (when) {
        const day = legacy ? '' : '<key>Weekday</key><integer>' + when.index + '</integer>';
        lines.push('<key>StartCalendarInterval</key><dict>' + day +
          '<key>Hour</key><integer>' + (legacy ? 10 : when.hour) + '</integer>' +
          '<key>Minute</key><integer>' + (legacy ? 0 : when.minute) + '</integer></dict>');
      }
      return [...lines, '</dict></plist>\n'].join('\n');
    };
    const calendar = when => plist(label, direct ? args : trigger, when);
    const workerSpec = plist(worker, args);
    const unload = name => {
      try { run('/bin/launchctl', ['bootout', domain + '/' + name]); }
      catch (err) { if (err.status !== 3 && err.status !== 113) throw err; }
    };
    const load = file => run('/bin/launchctl', ['bootstrap', domain, file]);
    if (previous) {
      if (!checkFile(workerFile, workerSpec)) throw Error('Falta el agente de sincronización.');
      return replaceSchedule(dest, calendar(previous), calendar(current), () => { unload(label); load(dest); });
    }
    const spec = calendar(current);
    if (enabled) fs.mkdirSync(dir, { recursive: true });
    checkFile(dest, spec);
    if (!direct) checkFile(workerFile, workerSpec);
    if (!enabled) {
      unload(label);
      managedFile(dest, spec, false);
      if (!direct) {
        unload(worker);
        managedFile(workerFile, workerSpec, false);
      }
      return;
    }
    const install = (file, data) => {
      managedFile(file, data, true);
      try { load(file); }
      catch (err) { managedFile(file, data, false); throw err; }
    };
    install(workerFile, workerSpec);
    try { install(dest, spec); }
    catch (err) { unload(worker); managedFile(workerFile, workerSpec, false); throw err; }
    return;
  }
  if (platform !== 'linux') throw Error('Se requiere Windows, macOS o Linux con systemd de usuario.');
  const dir = path.join(job.xdg || path.join(home, '.config'), 'systemd', 'user');
  const unit = path.join(dir, label);
  const service = '[Unit]\nDescription=EpiSkills\n[Service]\nType=oneshot\nTimeoutStartSec=15min\nExecStart='
    + [node,entry,'tarea'].map(unitArg).join(' ') + '\n';
  const calendar = when => {
    const time = legacy ? '*-*-* 10:00:00' : when.code + ' *-*-* ' + when.clock + ':00\nAccuracySec=1s';
    return '[Unit]\nDescription=EpiSkills\n[Timer]\nOnCalendar=' + time + '\nPersistent=true\n[Install]\nWantedBy=timers.target\n';
  };
  const schedule = calendar(current);
  const ctl = (...args) => run('/usr/bin/systemctl', ['--user', ...args]);
  if (enabled) fs.mkdirSync(dir, { recursive: true });
  // Verify both files before stopping an existing timer or replacing either file.
  const existingService = checkFile(unit + '.service', service);
  if (previous) {
    if (!existingService) throw Error('Falta el servicio de EpiSkills.');
    return replaceSchedule(unit + '.timer', calendar(previous), schedule, () => {
      ctl('daemon-reload');
      ctl('restart', label + '.timer');
    });
  }
  const existing = checkFile(unit + '.timer', schedule);
  if (!enabled && existing) ctl('disable','--now',label + '.timer');
  managedFile(unit + '.service', service, enabled);
  managedFile(unit + '.timer', schedule, enabled);
  try {
    ctl('daemon-reload');
    if (enabled) ctl('enable','--now', label + '.timer');
  } catch (err) {
    if (enabled) {
      managedFile(unit + '.timer', schedule, false);
      managedFile(unit + '.service', service, false);
    }
    throw err;
  }
}
