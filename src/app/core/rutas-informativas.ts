import { Routes } from '@angular/router';
import { PaginaInformativa } from '../shared/pagina-informativa/pagina-informativa';

export const rutasInformativas: Routes = [
  {
    path: 'acceso-denegado', component: PaginaInformativa, title: 'Acceso restringido · Kancha',
    data: { titulo: 'Acceso restringido', texto: 'Tu cuenta no tiene permiso para abrir esta página.', enlace: '/mi-cuenta', accion: 'Volver a mi cuenta' },
  },
];
