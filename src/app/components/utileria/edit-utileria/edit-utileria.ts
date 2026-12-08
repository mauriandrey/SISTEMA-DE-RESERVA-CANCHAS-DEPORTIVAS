import { Component, inject } from '@angular/core';
import { UtileriaService } from '../../../services/utileria-service';
import { leerPorId } from '../../administracion/registro-admin';
@Component({ selector: 'app-edit-utileria', standalone: false, templateUrl: './edit-utileria.html' })
export class EditUtileria {
  private readonly servicio = inject(UtileriaService);
  protected readonly consulta = leerPorId(clave => this.servicio.obtenerAdmin(clave));
}
