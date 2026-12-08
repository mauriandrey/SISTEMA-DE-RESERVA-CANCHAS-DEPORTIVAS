export interface ErrorResponse {
  codigo: string;
  mensaje: string;
  fecha: string;
  detalles: Record<string, string>;
}
