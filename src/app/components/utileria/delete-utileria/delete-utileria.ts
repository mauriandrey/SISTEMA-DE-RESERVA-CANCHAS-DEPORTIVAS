import { Component, inject } from '@angular/core';
import { UtileriaService } from '../../../services/utileria-service';
import { UtileriaResponse } from '../../../models/utileria';
import { leerPorId } from '../../administracion/registro-admin';
import { accionAdmin, navegacionAdmin } from '../../administracion/accion-admin';
@Component({ selector: 'app-delete-utileria', standalone: false, templateUrl: './delete-utileria.html' })
export class DeleteUtileria {
  private readonly servicio = inject(UtileriaService);
  protected readonly consulta = leerPorId(clave => this.servicio.obtenerAdmin(clave));
  protected readonly accion = accionAdmin();
  private readonly navegacion = navegacionAdmin();
  protected eliminar(registro: UtileriaResponse) {
    this.accion.enviar(this.servicio.eliminarAdmin(registro.id), () =>
      this.navegacion.volver(['/admin/utileria'], 'Se eliminó el registro.'));
  }
}
