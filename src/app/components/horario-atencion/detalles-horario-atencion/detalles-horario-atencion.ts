import { Component, inject } from '@angular/core';
import { HorarioAtencionService } from '../../../services/horario-atencion-service';
import { leerPorDia } from '../../administracion/registro-admin';
import { navegacionAdmin } from '../../administracion/accion-admin';
import { dias, hora } from '../../../core/presentacion-reserva';
@Component({ selector: 'app-detalles-horario-atencion', standalone: false, templateUrl: './detalles-horario-atencion.html' })
export class DetallesHorarioAtencion {
  private readonly servicio = inject(HorarioAtencionService);
  protected readonly consulta = leerPorDia(clave => this.servicio.obtenerAdmin(clave));
  protected readonly navegacion = navegacionAdmin();
  protected readonly dias = dias;
  protected readonly hora = hora;
}
