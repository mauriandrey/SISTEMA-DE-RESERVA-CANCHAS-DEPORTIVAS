import { Disciplina } from './disciplina';
import { Superficie } from './superficie';
import { TipoCancha } from './tipo-cancha';

export interface CanchaRequest {
  nombre: string;
  tipo: TipoCancha;
  superficie?: Superficie | null;
  activa: boolean;
}

export interface CanchaResponse extends CanchaRequest {
  id: number;
  superficie: Superficie | null;
  disciplinasCompatibles: Disciplina[];
}

export interface EstadoCanchaRequest {
  activa: boolean;
}

export interface ConsultaDisponibilidad {
  fecha: string;
  disciplina: Disciplina;
  duracion: 1 | 2;
}

export interface Bloque {
  inicio: string;
  fin: string;
}

export interface CanchaDisponible {
  cancha: CanchaResponse;
  horarios: Bloque[];
}

export interface DisponibilidadResponse extends ConsultaDisponibilidad {
  canchas: CanchaDisponible[];
}
