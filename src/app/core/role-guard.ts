import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { SesionService } from '../services/sesion-service';

export const roleGuard: CanActivateFn = ruta => {
  const cuenta = inject(SesionService).actual();
  if (cuenta && cuenta.rol === ruta.data['rol']) return true;
  return inject(Router).createUrlTree(['/acceso-denegado']);
};
