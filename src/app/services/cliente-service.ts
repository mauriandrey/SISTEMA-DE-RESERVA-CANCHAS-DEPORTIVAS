import { HttpClient, HttpResponse } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { ActionResponse } from '../models/action-response';
import { ClienteRequest, ClienteResponse } from '../models/cliente';

@Injectable({ providedIn: 'root' })
export class ClienteService {
  private readonly http = inject(HttpClient);
  private readonly admin = environment.apiUrl + '/admin/clientes';

  listarAdmin(): Observable<ActionResponse<ClienteResponse[]>> {
    return this.http.get<ActionResponse<ClienteResponse[]>>(this.admin);
  }

  obtenerAdmin(id: number): Observable<ActionResponse<ClienteResponse>> {
    return this.http.get<ActionResponse<ClienteResponse>>(`${this.admin}/${id}`);
  }

  crearAdmin(datos: ClienteRequest): Observable<HttpResponse<ActionResponse<ClienteResponse>>> {
    return this.http.post<ActionResponse<ClienteResponse>>(this.admin, datos, { observe: 'response' });
  }

  actualizarAdmin(id: number, datos: ClienteRequest): Observable<ActionResponse<ClienteResponse>> {
    return this.http.put<ActionResponse<ClienteResponse>>(`${this.admin}/${id}`, datos);
  }

  eliminarAdmin(id: number): Observable<ActionResponse<null>> {
    return this.http.delete<ActionResponse<null>>(`${this.admin}/${id}`);
  }
}
