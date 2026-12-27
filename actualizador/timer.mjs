import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

// Windows receives both paths as data. No shell interpolation of project names.
export const windowsTask = String.raw`$ErrorActionPreference = 'Stop'
$name = $env:EPI_NAME
$description = "EpiSkills - sincronización diaria ($name)"
$found = Get-ScheduledTask -TaskPath '\' | Where-Object { $_.TaskName -eq $name }
if ($found -and $found.Description -ne $description) { throw 'Ya existe una tarea ajena con ese nombre.' }
if ($env:EPI_ACTION -eq 'off') {
  if ($found) { Unregister-ScheduledTask -TaskPath '\' -TaskName $name -Confirm:$false }
  exit 0
}
$action = New-ScheduledTaskAction -Execute $env:EPI_NODE -Argument ('"' + $env:EPI_FILE + '" tarea')
$trigger = New-ScheduledTaskTrigger -Daily -At '10:00'
$settings = New-ScheduledTaskSettingsSet -StartWhenAvailable -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries -ExecutionTimeLimit (New-TimeSpan -Minutes 15)
$me = [Security.Principal.WindowsIdentity]::GetCurrent().Name
$principal = New-ScheduledTaskPrincipal -UserId $me -LogonType Interactive -RunLevel Limited
Register-ScheduledTask -TaskPath '\' -TaskName $name -Description $description -Action $action -Trigger $trigger -Principal $principal -Settings $settings -Force | Out-Null`;

const xml = s => s.replaceAll('&', '&amp;').replaceAll('<','&lt;').replaceAll('>', '&gt;');
const unitArg = s => '"' + s.replaceAll('\\','\\\\').replaceAll('"','\\"')
  .replaceAll('%','%%').replaceAll('$',() => '$$') + '"';

function managedFile(file, data, enabled) {
  const stat = fs.lstatSync(file, { throwIfNoEntry: false });
  if (stat && (!stat.isFile() || fs.readFileSync(file, 'utf8') !== data)) {
    throw Error('Se conserva el archivo modificado ' + file);
  }
  if (enabled && !stat) fs.writeFileSync(file, data, { flag: 'wx', mode: 0o600 });
  if (!enabled && stat) fs.unlinkSync(file);
}

function command(exe, args, vars = {}) {
  return execFileSync(exe, args, {
    windowsHide: true, timeout: 30000, env: { ...process.env, ...vars },
    encoding: 'utf8', stdio: ['ignore','pipe','pipe']
  });
}

export function timer(job, enabled, run = command) {
  const { platform, node, entry, home, label, uid } = job;
  if (/[\r\n\0]/.test(node + entry)) throw Error('Ruta no válida.');
  if (platform === 'win32') {
    const shell = path.join(process.env.SystemRoot || 'C:\\Windows', 'System32', 'WindowsPowerShell', 'v1.0', 'powershell.exe');
    run(shell, ['-NoProfile','-NonInteractive','-Command',windowsTask], {
      EPI_ACTION: enabled ? 'on' : 'off', EPI_NODE: node, EPI_FILE: entry, EPI_NAME: label
    });
    return;
  }
  if (platform === 'darwin') {
    const dir = path.join(home, 'Library', 'LaunchAgents');
    const dest = path.join(dir, label + '.plist');
    const domain = 'gui/' + uid;
    const spec = [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<plist version="1.0"><dict>',
      '<key>Label</key><string>' + label + '</string>',
      '<key>ProgramArguments</key><array><string>' + xml(node) + '</string><string>' + xml(entry) + '</string><string>tarea</string></array>',
      '<key>StartCalendarInterval</key><dict><key>Hour</key><integer>10</integer><key>Minute</key><integer>0</integer></dict>',
      '</dict></plist>\n'
    ].join('\n');
    if (enabled) fs.mkdirSync(dir, { recursive: true });
    managedFile(dest, spec, enabled);
    if (!enabled) {
      try { run('/bin/launchctl', ['bootout', domain + '/' + label]); }
      catch (err) { if (err.status !== 3 && err.status !== 113) throw err; }
    } else {
      try { run('/bin/launchctl', ['bootstrap', domain, dest]); }
      catch (err) { managedFile(dest, spec, false); throw err; }
    }
    return;
  }
  if (platform !== 'linux') throw Error('Se requiere Windows, macOS o Linux con systemd de usuario.');
  const dir = path.join(job.xdg || path.join(home, '.config'), 'systemd', 'user');
  const unit = path.join(dir, label);
  const service = '[Unit]\nDescription=EpiSkills\n[Service]\nType=oneshot\nTimeoutStartSec=15min\nExecStart='
    + [node,entry,'tarea'].map(unitArg).join(' ') + '\n';
  const schedule = '[Unit]\nDescription=EpiSkills\n[Timer]\nOnCalendar=*-*-* 10:00:00\nPersistent=true\n[Install]\nWantedBy=timers.target\n';
  const ctl = (...args) => run('/usr/bin/systemctl', ['--user', ...args]);
  if (enabled) fs.mkdirSync(dir, { recursive: true });
  if (!enabled && fs.existsSync(unit + '.timer')) ctl('disable','--now',label + '.timer');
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
