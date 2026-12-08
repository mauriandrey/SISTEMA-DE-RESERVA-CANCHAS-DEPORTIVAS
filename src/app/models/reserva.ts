import { Disciplina } from './disciplina';
import { EstadoReserva } from './estado-reserva';
import { ReservaUtileriaRequest, ReservaUtileriaResponse } from './reserva-utileria';

export interface ReservaRequest {
  canchaId: number;
  disciplina: Disciplina;
  fecha: string;
  horaInicio: string;
  duracion: 1 | 2;
  utileria?: ReservaUtileriaRequest[] | null;
}

export interface ReservaAdminRequest extends ReservaRequest {
  responsableId: number;
  estado?: EstadoReserva | null;
}

export interface ReservaAdminCrearRequest extends ReservaAdminRequest {
  estado?: EstadoReserva.CONFIRMADA | null;
}

export interface ReservaAdminActualizarRequest extends ReservaAdminRequest {
  estado: EstadoReserva;
  // El PUT reemplaza todos los detalles. Un arreglo vacío los elimina explícitamente.
  utileria: ReservaUtileriaRequest[];
}

export interface ReservaResponse extends ReservaAdminRequest {
  id: number;
  horaFin: string;
  estado: EstadoReserva;
  fechaCreacion: string;
  creado: string;
  modificado: string;
  utileria: ReservaUtileriaResponse[];
}
