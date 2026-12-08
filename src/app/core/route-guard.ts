import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { SesionService } from '../services/sesion-service';

export const routeGuard: CanActivateFn = (_ruta, estado) => {
  const sesion = inject(SesionService);
  return sesion.vigente() || inject(Router).createUrlTree(['/login'], { queryParams: { volver: estado.url } });
};

export const visitanteGuard: CanActivateFn = () =>
  !inject(SesionService).vigente() || inject(Router).createUrlTree(['/mi-cuenta']);
