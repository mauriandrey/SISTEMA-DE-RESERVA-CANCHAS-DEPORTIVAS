import { HttpErrorResponse } from '@angular/common/http';
import { ErrorResponse } from '../models/error-response';

function esRespuestaDeError(valor: unknown): valor is ErrorResponse {
  if (valor === null || typeof valor !== 'object') return false;
  return 'codigo' in valor && typeof valor.codigo === 'string' &&
    'mensaje' in valor && typeof valor.mensaje === 'string' &&
    'fecha' in valor && typeof valor.fecha === 'string' &&
    'detalles' in valor && valor.detalles !== null && typeof valor.detalles === 'object' &&
    !Array.isArray(valor.detalles) && Object.values(valor.detalles).every(mensaje => typeof mensaje === 'string');
}

export class ErrorApi extends Error {
  readonly estado: number;
  readonly respuesta: ErrorResponse | null;

  constructor(error: HttpErrorResponse, metodo: string) {
    const respuesta = esRespuestaDeError(error.error) ? error.error : null;
    let mensaje = 'El servidor devolvió una respuesta inesperada.';
    if (error.status === 0) {
      mensaje = metodo === 'GET'
        ? 'No se pudo consultar el servidor. Comprueba la conexión y vuelve a intentarlo.'
        : 'Se perdió la conexión. Consulta el registro para comprobar si se guardó el cambio antes de repetirlo.';
    }
    super(respuesta?.mensaje ?? mensaje);
    this.name = 'ErrorApi';
    this.estado = error.status;
    this.respuesta = respuesta;
  }
}
