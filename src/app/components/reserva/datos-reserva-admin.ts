import { inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ValidatorFn, Validators } from '@angular/forms';
import { Observable, forkJoin, of } from 'rxjs';
import { leer } from '../../core/lectura';
import { ahoraCampus, hora, idPositivo } from '../../core/presentacion-reserva';
import { CanchaResponse } from '../../models/cancha';
import { ReservaResponse } from '../../models/reserva';
import { UsuarioResponse } from '../../models/usuario';
import { UtileriaResponse } from '../../models/utileria';
import { CanchaService } from '../../services/cancha-service';
import { ReservaService } from '../../services/reserva-service';
import { UsuarioService } from '../../services/usuario-service';
import { UtileriaService } from '../../services/utileria-service';
import { leerPorId } from '../administracion/registro-admin';

export interface DatosReserva {
  reserva: ReservaResponse | null;
  canchas: CanchaResponse[];
  usuarios: UsuarioResponse[];
  implementos: UtileriaResponse[];
}

export function cargarFormularioReserva(editar: boolean) {
  const reservas = inject(ReservaService);
  const canchas = inject(CanchaService);
  const usuarios = inject(UsuarioService);
  const utileria = inject(UtileriaService);
  const cargar = (id?: number): Observable<DatosReserva> => forkJoin({
    reserva: id ? reservas.obtenerAdmin(id) : of(null),
    canchas: canchas.listarAdmin(), usuarios: usuarios.listarAdmin(), implementos: utileria.listarAdmin(),
  });
  return editar ? leerPorId(id => cargar(id)) : leer(() => cargar());
}

export function leerPorImplemento<T>(cargar: (reservaId: number, utileriaId: number) => Observable<T>) {
  const ruta = inject(ActivatedRoute);
  return leer(() => {
    const id = idPositivo(ruta.snapshot.paramMap.get('id'));
    const utileriaId = idPositivo(ruta.snapshot.paramMap.get('utileriaId'));
    if (!id || !utileriaId) throw new Error('Identificador inválido');
    return cargar(id, utileriaId);
  }, ruta.paramMap);
}

export const cantidadPositiva: ValidatorFn[] = [
  Validators.required, Validators.min(1), Validators.max(2147483647),
  control => control.value == null || Number.isInteger(control.value) ? null : { entero: true },
];

export function inicioPasado(r: ReservaResponse): boolean {
  return r.fecha + 'T' + hora(r.horaInicio) + ':00' < ahoraCampus();
}
