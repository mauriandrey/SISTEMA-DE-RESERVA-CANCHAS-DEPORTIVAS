import { Component, inject } from '@angular/core';
import { CanchaService } from '../../../services/cancha-service';
import { CanchaResponse } from '../../../models/cancha';
import { leerPorId } from '../../administracion/registro-admin';
import { accionAdmin, navegacionAdmin } from '../../administracion/accion-admin';
@Component({ selector: 'app-delete-cancha', standalone: false, templateUrl: './delete-cancha.html' })
export class DeleteCancha {
  private readonly servicio = inject(CanchaService);
  protected readonly consulta = leerPorId(clave => this.servicio.obtenerAdmin(clave));
  protected readonly accion = accionAdmin();
  private readonly navegacion = navegacionAdmin();
  protected eliminar(registro: CanchaResponse) {
    this.accion.enviar(this.servicio.eliminarAdmin(registro.id), () =>
      this.navegacion.volver(['/admin/canchas'], 'Se eliminó el registro.'));
  }
}
