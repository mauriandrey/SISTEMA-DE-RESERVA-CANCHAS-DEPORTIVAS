import { Component, inject } from '@angular/core';
import { ClienteService } from '../../../services/cliente-service';
import { map } from 'rxjs';
import { leerPorId } from '../../administracion/registro-admin';
import { ClienteResponse } from '../../../models/cliente';
import { accionAdmin, navegacionAdmin } from '../../administracion/accion-admin';

@Component({
  selector: 'app-delete-cliente', standalone: false,
  templateUrl: './delete-cliente.html', styleUrl: './delete-cliente.css',
})
export class DeleteCliente {
  private readonly servicio = inject(ClienteService);
  protected readonly consulta = leerPorId(id => this.servicio.obtenerAdmin(id).pipe(map(r => r.result)));
  protected readonly accion = accionAdmin();
  private readonly navegacion = navegacionAdmin();

  protected eliminar(registro: ClienteResponse) {
    this.accion.enviar(this.servicio.eliminarAdmin(registro.id), respuesta =>
      this.navegacion.volver(['/admin/clientes'], respuesta.message));
  }
}
