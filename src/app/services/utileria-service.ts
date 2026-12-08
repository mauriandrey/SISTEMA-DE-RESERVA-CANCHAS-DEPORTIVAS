import { HttpClient, HttpResponse } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { ConsultaDisponibilidadUtileria, ExistenciasRequest, UtileriaDisponibilidadResponse, UtileriaRequest, UtileriaResponse } from '../models/utileria';

@Injectable({ providedIn: 'root' })
export class UtileriaService {
  private readonly http = inject(HttpClient);
  private readonly url = environment.apiUrl + '/utileria';
  private readonly admin = environment.apiUrl + '/admin/utileria';

  listar(): Observable<UtileriaResponse[]> {
    return this.http.get<UtileriaResponse[]>(this.url);
  }

  obtener(id: number): Observable<UtileriaResponse> {
    return this.http.get<UtileriaResponse>(`${this.url}/${id}`);
  }

  disponibilidad(consulta: ConsultaDisponibilidadUtileria): Observable<UtileriaDisponibilidadResponse> {
    return this.http.get<UtileriaDisponibilidadResponse>(`${this.url}/disponibilidad`, { params: { ...consulta } });
  }

  listarAdmin(): Observable<UtileriaResponse[]> {
    return this.http.get<UtileriaResponse[]>(this.admin);
  }

  obtenerAdmin(id: number): Observable<UtileriaResponse> {
    return this.http.get<UtileriaResponse>(`${this.admin}/${id}`);
  }

  crearAdmin(datos: UtileriaRequest): Observable<HttpResponse<UtileriaResponse>> {
    return this.http.post<UtileriaResponse>(this.admin, datos, { observe: 'response' });
  }

  actualizarAdmin(id: number, datos: UtileriaRequest): Observable<UtileriaResponse> {
    return this.http.put<UtileriaResponse>(`${this.admin}/${id}`, datos);
  }

  eliminarAdmin(id: number): Observable<void> {
    return this.http.delete<void>(`${this.admin}/${id}`);
  }

  cambiarExistencias(id: number, datos: ExistenciasRequest): Observable<UtileriaResponse> {
    return this.http.patch<UtileriaResponse>(`${this.admin}/${id}/existencias`, datos);
  }
}
