import { Component, inject } from '@angular/core';
import { ReservaService } from '../../../services/reserva-service';
import { accionAdmin, navegacionAdmin } from '../../administracion/accion-admin';
import { leerPorId } from '../../administracion/registro-admin';

@Component({
  selector: 'app-delete-reserva', standalone: false, templateUrl: './delete-reserva.html',
  styleUrl: './delete-reserva.css',
})
export class DeleteReserva {
  private readonly reservas = inject(ReservaService);
  private readonly navegacion = navegacionAdmin();
  protected readonly accion = accionAdmin();
  protected readonly consulta = leerPorId(id => this.reservas.obtenerAdmin(id));
  protected eliminar(id: number) {
    this.accion.enviar(this.reservas.eliminarAdmin(id), () => this.navegacion.volver(['/admin/reservas'], 'Se eliminó la reserva y sus detalles.'));
  }
}
