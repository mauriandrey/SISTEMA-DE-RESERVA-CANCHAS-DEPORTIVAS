import { ClienteRequest } from './cliente';
import { Rol } from './rol';

export interface UsuarioRequest extends ClienteRequest {
  username: string;
  password: string;
  telefono: string;
}

export interface UsuarioActualizarRequest {
  username: string;
  password?: string | null;
  activo: boolean;
  clienteId?: number | null;
}

export interface UsuarioResponse {
  id: number;
  username: string;
  rol: Rol;
  activo: boolean;
  clienteId: number | null;
}
