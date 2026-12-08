import { HttpClient, HttpResponse } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { ReservaAdminActualizarRequest, ReservaAdminCrearRequest, ReservaRequest, ReservaResponse } from '../models/reserva';

@Injectable({ providedIn: 'root' })
export class ReservaService {
  private readonly http = inject(HttpClient);
  private readonly url = environment.apiUrl + '/reservas';
  private readonly admin = environment.apiUrl + '/admin/reservas';

  crear(datos: ReservaRequest): Observable<HttpResponse<ReservaResponse>> {
    return this.http.post<ReservaResponse>(this.url, datos, { observe: 'response' });
  }

  misReservas(): Observable<ReservaResponse[]> {
    return this.http.get<ReservaResponse[]>(`${this.url}/mis-reservas`);
  }

  obtener(id: number): Observable<ReservaResponse> {
    return this.http.get<ReservaResponse>(`${this.url}/${id}`);
  }

  cancelar(id: number): Observable<ReservaResponse> {
    return this.http.patch<ReservaResponse>(`${this.url}/${id}/cancelar`, null);
  }

  listarAdmin(): Observable<ReservaResponse[]> {
    return this.http.get<ReservaResponse[]>(this.admin);
  }

  obtenerAdmin(id: number): Observable<ReservaResponse> {
    return this.http.get<ReservaResponse>(`${this.admin}/${id}`);
  }

  crearAdmin(datos: ReservaAdminCrearRequest): Observable<HttpResponse<ReservaResponse>> {
    return this.http.post<ReservaResponse>(this.admin, datos, { observe: 'response' });
  }

  actualizarAdmin(id: number, datos: ReservaAdminActualizarRequest): Observable<ReservaResponse> {
    return this.http.put<ReservaResponse>(`${this.admin}/${id}`, datos);
  }

  eliminarAdmin(id: number): Observable<void> {
    return this.http.delete<void>(`${this.admin}/${id}`);
  }

  cancelarAdmin(id: number): Observable<ReservaResponse> {
    return this.http.patch<ReservaResponse>(`${this.admin}/${id}/cancelar`, null);
  }
}
