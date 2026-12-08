import { DetalleCanchaPublica } from './components/cancha/detalle-cancha-publica/detalle-cancha-publica';
import { HorariosPublicados } from './components/horario-atencion/horarios-publicados/horarios-publicados';
import { UtileriaPublicada } from './components/utileria/utileria-publicada/utileria-publicada';
import { Disponibilidad } from './components/reserva-personal/disponibilidad/disponibilidad';
import { NuevaReserva } from './components/reserva-personal/nueva-reserva/nueva-reserva';
import { MisReservas } from './components/reserva-personal/mis-reservas/mis-reservas';
import { DetalleReserva } from './components/reserva-personal/detalle-reserva/detalle-reserva';
import { Rol } from './models/rol';
import { roleGuard } from './core/role-guard';
import { Ingreso } from './components/auth/ingreso/ingreso';
import { Registro } from './components/auth/registro/registro';
import { MiCuenta } from './components/auth/mi-cuenta/mi-cuenta';
import { routeGuard, visitanteGuard } from './core/route-guard';
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ExplorarCanchas } from './components/cancha/explorar-canchas/explorar-canchas';
import { ReferenciaDisciplina } from './components/cancha/referencia-disciplina/referencia-disciplina';
import { HomePage } from './components/home/home-page/home-page';
import { rutasInformativas } from './core/rutas-informativas';
import { PaginaInformativa } from './shared/pagina-informativa/pagina-informativa';

const routes: Routes = [
  { path: '', pathMatch: 'full', component: HomePage, title: 'Inicio · Kancha' },
  { path: 'canchas', component: ExplorarCanchas, title: 'Canchas · Kancha' },
  { path: 'canchas/disciplina/:clave', component: ReferenciaDisciplina, title: 'Ficha de disciplina · Kancha' },
  { path: 'registro', component: Registro, canActivate: [visitanteGuard], title: 'Registro · Kancha' },
  { path: 'login', component: Ingreso, canActivate: [visitanteGuard], title: 'Iniciar sesión · Kancha' },
  { path: 'mi-cuenta', component: MiCuenta, canActivate: [routeGuard], title: 'Mi cuenta · Kancha' },
  { path: 'canchas/:id', component: DetalleCanchaPublica, title: 'Detalle de cancha · Kancha' },
  { path: 'disponibilidad', component: Disponibilidad, title: 'Disponibilidad · Kancha' },
  { path: 'horarios', component: HorariosPublicados, canActivate: [routeGuard], title: 'Horarios de atención · Kancha' },
  { path: 'horarios/:dia', component: HorariosPublicados, canActivate: [routeGuard], title: 'Detalle del horario · Kancha' },
  { path: 'utileria', component: UtileriaPublicada, canActivate: [routeGuard], title: 'Utilería · Kancha' },
  { path: 'utileria/:id', component: UtileriaPublicada, canActivate: [routeGuard], title: 'Detalle de utilería · Kancha' },
  { path: 'reservas/nueva', component: NuevaReserva, canActivate: [routeGuard, roleGuard], data: { rol: Rol.CLIENTE }, title: 'Nueva reserva · Kancha' },
  { path: 'mis-reservas', component: MisReservas, canActivate: [routeGuard, roleGuard], data: { rol: Rol.CLIENTE }, title: 'Mis reservas · Kancha' },
  { path: 'mis-reservas/:id', component: DetalleReserva, canActivate: [routeGuard, roleGuard], data: { rol: Rol.CLIENTE }, title: 'Detalle de reserva · Kancha' },
  {
    path: 'admin', canActivate: [routeGuard, roleGuard], canActivateChild: [routeGuard, roleGuard],
    data: { rol: Rol.ADMIN },
    loadChildren: () => import('./components/administracion/instalaciones-module').then(m => m.InstalacionesModule),
  },
  ...rutasInformativas,
  {
    path: '**', component: PaginaInformativa, title: 'Página no encontrada · Kancha',
    data: { titulo: 'Página no encontrada', texto: 'Revisa la dirección o vuelve al inicio para continuar.', enlace: '/', accion: 'Volver al inicio' },
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { scrollPositionRestoration: 'enabled' })],
  exports: [RouterModule],
})
export class AppRoutingModule {}
