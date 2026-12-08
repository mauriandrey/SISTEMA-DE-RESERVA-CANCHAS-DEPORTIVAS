import { Injectable, inject, linkedSignal, signal } from '@angular/core';
import { Bloque, CanchaResponse, ConsultaDisponibilidad } from '../models/cancha';
import { SesionService } from './sesion-service';

export interface Seleccion {
  consulta: ConsultaDisponibilidad;
  cancha: CanchaResponse;
  bloque: Bloque;
}

@Injectable({ providedIn: 'root' })
export class SeleccionReserva {
  readonly bloque = signal<Seleccion | null>(null);
  private readonly sesion = inject(SesionService);
  // Un envío incierto se desbloquea después de consultar el historial de esta cuenta.
  readonly envio = linkedSignal((): 'libre' | 'enviando' | 'incierto' => {
    this.sesion.actual();
    return 'libre';
  });
}
