import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { SesionService } from '../services/sesion-service';
import { ErrorApi } from './error-api';
import { rutaApi } from './ruta-api';

export const errorInterceptor: HttpInterceptorFn = (peticion, siguiente) => {
  if (rutaApi(peticion.url) === null) return siguiente(peticion);
  const sesion = inject(SesionService);
  const router = inject(Router);
  return siguiente(peticion).pipe(catchError((error: unknown) => {
    if (!(error instanceof HttpErrorResponse)) return throwError(() => error);

    // Un 401 tardío solo puede cerrar la sesión que envió esa petición.
    const cuenta = sesion.actual();
    if (error.status === 401 && cuenta && peticion.headers.get('Authorization') === 'Bearer ' + cuenta.token) {
      sesion.cerrar();
      void router.navigate(['/login'], { queryParams: { motivo: 'sesion-expirada' } });
    }
    return throwError(() => new ErrorApi(error, peticion.method));
  }));
};
