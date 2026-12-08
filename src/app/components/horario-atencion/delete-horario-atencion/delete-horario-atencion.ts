import { Component, inject } from '@angular/core';
import { HorarioAtencionService } from '../../../services/horario-atencion-service';
import { HorarioAtencionResponse } from '../../../models/horario-atencion';
import { leerPorDia } from '../../administracion/registro-admin';
import { accionAdmin, navegacionAdmin } from '../../administracion/accion-admin';
import { dias } from '../../../core/presentacion-reserva';
@Component({ selector: 'app-delete-horario-atencion', standalone: false, templateUrl: './delete-horario-atencion.html' })
export class DeleteHorarioAtencion {
  private readonly servicio = inject(HorarioAtencionService);
  protected readonly consulta = leerPorDia(clave => this.servicio.obtenerAdmin(clave));
  protected readonly accion = accionAdmin();
  private readonly navegacion = navegacionAdmin();
  protected readonly dias = dias;
  protected eliminar(registro: HorarioAtencionResponse) {
    this.accion.enviar(this.servicio.eliminarAdmin(registro.dia), () =>
      this.navegacion.volver(['/admin/horarios'], 'Se eliminó el registro.'));
  }
}
