export interface ClienteRequest {
  cedula: string;
  nombres: string;
  apellidos: string;
  email: string;
  telefono?: string | null;
}

export interface ClienteResponse extends ClienteRequest {
  id: number;
  telefono: string | null;
  creado: string;
  modificado: string;
}
