import { Superficie } from '../../models/superficie';
import { TipoCancha } from '../../models/tipo-cancha';
import { TipoImplemento } from '../../models/tipo-implemento';

export const tiposCancha: Record<TipoCancha, string> = {
  FUTBOL_11: 'Fútbol 11', FUTBOL_6: 'Fútbol 6', BASQUET: 'Básquet', VOLEY_ECUAVOLEY: 'Vóley y ecuavóley', TENIS: 'Tenis',
};
export const tiposImplemento: Record<TipoImplemento, string> = {
  BALON: 'Balón', CHALECO: 'Chaleco', RAQUETA: 'Raqueta', TUBO_PELOTAS: 'Tubo de pelotas',
};
export function superficieTexto(valor: Superficie | null): string {
  if (valor === null) return 'Sin especificar';
  return { NATURAL: 'Natural', SINTETICA: 'Sintética', OTRA: 'Otra' }[valor];
}
