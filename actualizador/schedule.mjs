// Only the weekday and the local time are configurable. All task actions stay local.
export const DEFAULT_SCHEDULE = 'Thu 11:00';
const days = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
const codes = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const time = /^(?:[01][0-9]|2[0-3]):[0-5][0-9]$/;

export function parseSchedule(value) {
  if (!value || typeof value.dia !== 'string' || typeof value.hora !== 'string'
    || Object.keys(value).length !== 2 || !time.test(value.hora)) throw Error('Horario no válido.');
  const day = value.dia.trim().normalize('NFC').toLowerCase()
    .replace(/^miercoles$/, 'miércoles').replace(/^sabado$/, 'sábado');
  const index = days.indexOf(day);
  if (index === -1) throw Error('Día de la semana no válido.');
  return codes[index] + ' ' + value.hora;
}

export function weekly(id) {
  const index = codes.indexOf(typeof id === 'string' ? id.slice(0, 3) : '');
  if (index < 0 || id[3] !== ' ' || !time.test(id.slice(4))) throw Error('Horario local no válido.');
  const clock = id.slice(4);
  const [hour, minute] = clock.split(':').map(Number);
  return { index, day: days[index], code: codes[index], clock, hour, minute, label: days[index] + ' a las ' + clock + ' (hora local)' };
}
