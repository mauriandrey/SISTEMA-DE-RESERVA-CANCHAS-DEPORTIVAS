import { DiaSemana } from '../models/dia-semana';

export const dias: Record<DiaSemana, string> = {
  MONDAY: 'Lunes', TUESDAY: 'Martes', WEDNESDAY: 'Miércoles', THURSDAY: 'Jueves',
  FRIDAY: 'Viernes', SATURDAY: 'Sábado', SUNDAY: 'Domingo',
};

const reloj = new Intl.DateTimeFormat('sv-SE', {
  timeZone: 'America/Guayaquil', dateStyle: 'short', timeStyle: 'medium', hourCycle: 'h23',
});
export function ahoraCampus(): string {
  return reloj.format(new Date()).replace(' ', 'T');
}
export function hora(valor: string): string {
  return /^([01]\d|2[0-3]):[0-5]\d(:[0-5]\d)?$/.test(valor) ? valor.slice(0, 5) : '';
}
export function fechaLocal(valor: string): string {
  return valor.split('-').reverse().join('/');
}
export function idPositivo(valor: string | null): number {
  return valor && /^[1-9]\d*$/.test(valor) && Number.isSafeInteger(Number(valor)) ? Number(valor) : 0;
}
