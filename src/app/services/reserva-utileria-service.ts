import { HttpClient, HttpResponse } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { ReservaResponse } from '../models/reserva';
import { CantidadDetalleRequest, ReservaUtileriaRequest, ReservaUtileriaResponse } from '../models/reserva-utileria';

@Injectable({ providedIn: 'root' })
export class ReservaUtileriaService {
  private readonly http = inject(HttpClient);
  private readonly reservas = environment.apiUrl + '/admin/reservas';

  listar(reservaId: number): Observable<ReservaUtileriaResponse[]> {
    return this.http.get<ReservaUtileriaResponse[]>(`${this.reservas}/${reservaId}/utileria`);
  }

  obtener(reservaId: number, utileriaId: number): Observable<ReservaUtileriaResponse> {
    return this.http.get<ReservaUtileriaResponse>(`${this.reservas}/${reservaId}/utileria/${utileriaId}`);
  }

  agregar(reservaId: number, datos: ReservaUtileriaRequest): Observable<HttpResponse<ReservaResponse>> {
    return this.http.post<ReservaResponse>(`${this.reservas}/${reservaId}/utileria`, datos, { observe: 'response' });
  }

  cambiarCantidad(reservaId: number, utileriaId: number, datos: CantidadDetalleRequest): Observable<ReservaResponse> {
    return this.http.put<ReservaResponse>(`${this.reservas}/${reservaId}/utileria/${utileriaId}`, datos);
  }

  eliminar(reservaId: number, utileriaId: number): Observable<void> {
    return this.http.delete<void>(`${this.reservas}/${reservaId}/utileria/${utileriaId}`);
  }
}
