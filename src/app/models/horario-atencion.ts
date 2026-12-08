import { DiaSemana } from './dia-semana';

export interface HorarioAtencionRequest {
  apertura: string;
  cierre: string;
}

export interface HorarioCrearRequest extends HorarioAtencionRequest {
  dia: DiaSemana;
}

export interface HorarioAtencionResponse extends HorarioCrearRequest {
  id: number;
}
