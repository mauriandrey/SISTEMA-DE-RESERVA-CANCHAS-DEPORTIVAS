import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { SesionService } from '../services/sesion-service';
import { rutaApi } from './ruta-api';

export const jwtInterceptor: HttpInterceptorFn = (peticion, siguiente) => {
  const ruta = rutaApi(peticion.url);
  if (ruta === null || ruta.startsWith('auth/') ||
      (peticion.method === 'GET' && (ruta === 'canchas' || ruta.startsWith('canchas/')))) {
    return siguiente(peticion);
  }

  const cuenta = inject(SesionService).actual();
  if (!cuenta) return siguiente(peticion);
  return siguiente(peticion.clone({ setHeaders: { Authorization: 'Bearer ' + cuenta.token } }));
};
