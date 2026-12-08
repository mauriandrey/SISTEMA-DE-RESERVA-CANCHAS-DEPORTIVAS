import { HttpClient, HttpResponse } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { CanchaRequest, CanchaResponse, ConsultaDisponibilidad, DisponibilidadResponse, EstadoCanchaRequest } from '../models/cancha';

@Injectable({ providedIn: 'root' })
export class CanchaService {
  private readonly http = inject(HttpClient);
  private readonly url = environment.apiUrl + '/canchas';
  private readonly admin = environment.apiUrl + '/admin/canchas';

  listar(): Observable<CanchaResponse[]> {
    return this.http.get<CanchaResponse[]>(this.url);
  }

  obtener(id: number): Observable<CanchaResponse> {
    return this.http.get<CanchaResponse>(`${this.url}/${id}`);
  }

  disponibilidad(consulta: ConsultaDisponibilidad): Observable<DisponibilidadResponse> {
    return this.http.get<DisponibilidadResponse>(`${this.url}/disponibilidad`, { params: { ...consulta } });
  }

  listarAdmin(): Observable<CanchaResponse[]> {
    return this.http.get<CanchaResponse[]>(this.admin);
  }

  obtenerAdmin(id: number): Observable<CanchaResponse> {
    return this.http.get<CanchaResponse>(`${this.admin}/${id}`);
  }

  crearAdmin(datos: CanchaRequest): Observable<HttpResponse<CanchaResponse>> {
    return this.http.post<CanchaResponse>(this.admin, datos, { observe: 'response' });
  }

  actualizarAdmin(id: number, datos: CanchaRequest): Observable<CanchaResponse> {
    return this.http.put<CanchaResponse>(`${this.admin}/${id}`, datos);
  }

  eliminarAdmin(id: number): Observable<void> {
    return this.http.delete<void>(`${this.admin}/${id}`);
  }

  cambiarEstado(id: number, datos: EstadoCanchaRequest): Observable<CanchaResponse> {
    return this.http.patch<CanchaResponse>(`${this.admin}/${id}/estado`, datos);
  }
}
