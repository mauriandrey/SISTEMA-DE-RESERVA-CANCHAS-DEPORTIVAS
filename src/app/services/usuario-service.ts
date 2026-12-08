import { HttpClient, HttpResponse } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { UsuarioActualizarRequest, UsuarioRequest, UsuarioResponse } from '../models/usuario';

@Injectable({ providedIn: 'root' })
export class UsuarioService {
  private readonly http = inject(HttpClient);
  private readonly registro = environment.apiUrl + '/auth/registro';
  private readonly admin = environment.apiUrl + '/admin/usuarios';

  registrar(datos: UsuarioRequest): Observable<HttpResponse<UsuarioResponse>> {
    return this.http.post<UsuarioResponse>(this.registro, datos, { observe: 'response' });
  }

  listarAdmin(): Observable<UsuarioResponse[]> {
    return this.http.get<UsuarioResponse[]>(this.admin);
  }

  obtenerAdmin(id: number): Observable<UsuarioResponse> {
    return this.http.get<UsuarioResponse>(`${this.admin}/${id}`);
  }

  crearAdmin(datos: UsuarioRequest): Observable<HttpResponse<UsuarioResponse>> {
    return this.http.post<UsuarioResponse>(this.admin, datos, { observe: 'response' });
  }

  actualizarAdmin(id: number, datos: UsuarioActualizarRequest): Observable<UsuarioResponse> {
    return this.http.put<UsuarioResponse>(`${this.admin}/${id}`, datos);
  }

  eliminarAdmin(id: number): Observable<void> {
    return this.http.delete<void>(`${this.admin}/${id}`);
  }
}
