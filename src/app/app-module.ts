import { ReactiveFormsModule } from '@angular/forms';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { PanelAdmin } from './components/administracion/panel-admin/panel-admin';
import { SiteLayout } from './layout/site-layout/site-layout';
import { HomePage } from './components/home/home-page/home-page';
import { ExplorarCanchas } from './components/cancha/explorar-canchas/explorar-canchas';
import { ReferenciaDisciplina } from './components/cancha/referencia-disciplina/referencia-disciplina';
import { ListaDisciplinas } from './shared/lista-disciplinas/lista-disciplinas';
import { PaginaInformativa } from './shared/pagina-informativa/pagina-informativa';
import { FotoReferencia } from './shared/foto-referencia/foto-referencia';
import { jwtInterceptor } from './core/jwt-interceptor';
import { errorInterceptor } from './core/error-interceptor';
import { Ingreso } from './components/auth/ingreso/ingreso';
import { Registro } from './components/auth/registro/registro';
import { MiCuenta } from './components/auth/mi-cuenta/mi-cuenta';
import { CampoAcceso } from './components/auth/campo-acceso/campo-acceso';
import { DetalleCanchaPublica } from './components/cancha/detalle-cancha-publica/detalle-cancha-publica';
import { Disponibilidad } from './components/reserva-personal/disponibilidad/disponibilidad';
import { NuevaReserva } from './components/reserva-personal/nueva-reserva/nueva-reserva';
import { MisReservas } from './components/reserva-personal/mis-reservas/mis-reservas';
import { DetalleReserva } from './components/reserva-personal/detalle-reserva/detalle-reserva';
import { HorariosPublicados } from './components/horario-atencion/horarios-publicados/horarios-publicados';
import { UtileriaPublicada } from './components/utileria/utileria-publicada/utileria-publicada';
import { BloqueHorario } from './shared/bloque-horario/bloque-horario';
import { EstadoReserva } from './shared/estado-reserva/estado-reserva';
import { ControlesTabla } from './shared/controles-tabla/controles-tabla';

@NgModule({
  declarations: [
    App,
    SiteLayout,
    HomePage,
    ExplorarCanchas,
    ReferenciaDisciplina,
    ListaDisciplinas,
    PaginaInformativa,
    Ingreso,
    Registro,
    MiCuenta,
    DetalleCanchaPublica,
    Disponibilidad,
    NuevaReserva,
    MisReservas,
    DetalleReserva,
    HorariosPublicados,
    UtileriaPublicada,
  ],
  imports: [PanelAdmin, BrowserModule, ReactiveFormsModule, AppRoutingModule, BloqueHorario, EstadoReserva, ControlesTabla, FotoReferencia, CampoAcceso],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideHttpClient(withInterceptors([jwtInterceptor, errorInterceptor])),
  ],
  bootstrap: [App],
})
export class AppModule {}
