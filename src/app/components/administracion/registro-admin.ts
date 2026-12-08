import { inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { leer } from '../../core/lectura';
import { idPositivo } from '../../core/presentacion-reserva';
import { DiaSemana } from '../../models/dia-semana';

export function leerPorId<T>(obtener: (id: number) => Observable<T>) {
  const ruta = inject(ActivatedRoute);
  return leer(() => {
    const id = idPositivo(ruta.snapshot.paramMap.get('id'));
    if (!id) throw new Error('Identificador inválido');
    return obtener(id);
  }, ruta.paramMap);
}
export function leerPorDia<T>(obtener: (dia: DiaSemana) => Observable<T>) {
  const ruta = inject(ActivatedRoute);
  return leer(() => {
    const dia = Object.values(DiaSemana).find(d => d === ruta.snapshot.paramMap.get('dia'));
    if (!dia) throw new Error('Día inválido');
    return obtener(dia);
  }, ruta.paramMap);
}
