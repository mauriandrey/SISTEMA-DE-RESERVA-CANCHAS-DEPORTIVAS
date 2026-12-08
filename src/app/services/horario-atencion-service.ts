import { HttpClient, HttpResponse } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { DiaSemana } from '../models/dia-semana';
import { HorarioAtencionRequest, HorarioAtencionResponse, HorarioCrearRequest } from '../models/horario-atencion';

@Injectable({ providedIn: 'root' })
export class HorarioAtencionService {
  private readonly http = inject(HttpClient);
  private readonly url = environment.apiUrl + '/horarios';
  private readonly admin = environment.apiUrl + '/admin/horarios';

  listar(): Observable<HorarioAtencionResponse[]> {
    return this.http.get<HorarioAtencionResponse[]>(this.url);
  }

  obtener(dia: DiaSemana): Observable<HorarioAtencionResponse> {
    return this.http.get<HorarioAtencionResponse>(`${this.url}/${dia}`);
  }

  listarAdmin(): Observable<HorarioAtencionResponse[]> {
    return this.http.get<HorarioAtencionResponse[]>(this.admin);
  }

  obtenerAdmin(dia: DiaSemana): Observable<HorarioAtencionResponse> {
    return this.http.get<HorarioAtencionResponse>(`${this.admin}/${dia}`);
  }

  crearAdmin(datos: HorarioCrearRequest): Observable<HttpResponse<HorarioAtencionResponse>> {
    return this.http.post<HorarioAtencionResponse>(this.admin, datos, { observe: 'response' });
  }

  actualizarAdmin(dia: DiaSemana, datos: HorarioAtencionRequest): Observable<HorarioAtencionResponse> {
    return this.http.put<HorarioAtencionResponse>(`${this.admin}/${dia}`, datos);
  }

  eliminarAdmin(dia: DiaSemana): Observable<void> {
    return this.http.delete<void>(`${this.admin}/${dia}`);
  }
}
