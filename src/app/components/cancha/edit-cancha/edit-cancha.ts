import { Component, inject } from '@angular/core';
import { CanchaService } from '../../../services/cancha-service';
import { leerPorId } from '../../administracion/registro-admin';
@Component({ selector: 'app-edit-cancha', standalone: false, templateUrl: './edit-cancha.html' })
export class EditCancha {
  private readonly servicio = inject(CanchaService);
  protected readonly consulta = leerPorId(clave => this.servicio.obtenerAdmin(clave));
}
