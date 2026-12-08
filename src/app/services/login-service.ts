import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { environment } from '../../environments/environment';
import { ActionResponse } from '../models/action-response';
import { LoginRequest, LoginResponse } from '../models/login';
import { SesionService } from './sesion-service';

@Injectable({ providedIn: 'root' })
export class LoginService {
  private readonly http = inject(HttpClient);
  private readonly sesion = inject(SesionService);

  iniciarSesion(datos: LoginRequest): Observable<ActionResponse<LoginResponse>> {
    return this.http.post<ActionResponse<LoginResponse>>(environment.apiUrl + '/auth/login', datos).pipe(
      tap(respuesta => this.sesion.iniciar(respuesta.result)),
    );
  }
}
