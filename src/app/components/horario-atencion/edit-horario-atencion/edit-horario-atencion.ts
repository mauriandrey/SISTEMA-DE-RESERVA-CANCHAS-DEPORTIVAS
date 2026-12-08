import { Component, inject } from '@angular/core';
import { HorarioAtencionService } from '../../../services/horario-atencion-service';
import { leerPorDia } from '../../administracion/registro-admin';
@Component({ selector: 'app-edit-horario-atencion', standalone: false, templateUrl: './edit-horario-atencion.html' })
export class EditHorarioAtencion {
  private readonly servicio = inject(HorarioAtencionService);
  protected readonly consulta = leerPorDia(clave => this.servicio.obtenerAdmin(clave));
}
