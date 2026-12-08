import { ConsultaDisponibilidad } from './cancha';
import { Disciplina } from './disciplina';
import { TipoImplemento } from './tipo-implemento';

export interface UtileriaRequest {
  nombre: string;
  tipo: TipoImplemento;
  existencias: number;
  activa: boolean;
  disciplinasCompatibles: Disciplina[];
}

export interface UtileriaResponse extends UtileriaRequest {
  id: number;
  creado: string;
  modificado: string;
}

export interface ExistenciasRequest {
  existencias: number;
}

export interface ConsultaDisponibilidadUtileria extends ConsultaDisponibilidad {
  horaInicio: string;
}

export interface ImplementoDisponible {
  implemento: UtileriaResponse;
  comprometidas: number;
  disponibles: number;
}

export interface UtileriaDisponibilidadResponse extends ConsultaDisponibilidadUtileria {
  horaFin: string;
  implementos: ImplementoDisponible[];
}
