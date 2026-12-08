import { Rol } from './rol';

export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  username: string;
  rol: Rol;
  token: string;
}
