export interface ReservaUtileriaRequest {
  utileriaId: number;
  cantidad: number;
}

export interface CantidadDetalleRequest {
  cantidad: number;
}

export interface ReservaUtileriaResponse extends ReservaUtileriaRequest {
  id: number;
  creado: string;
  modificado: string;
}
