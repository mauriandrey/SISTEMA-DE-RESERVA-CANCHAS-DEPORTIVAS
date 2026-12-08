import { Component, inject } from '@angular/core';
import { ClienteService } from '../../../services/cliente-service';
import { map } from 'rxjs';
import { leerPorId } from '../../administracion/registro-admin';
import { navegacionAdmin } from '../../administracion/accion-admin';

@Component({
  selector: 'app-detalles-cliente', standalone: false,
  templateUrl: './detalles-cliente.html', styleUrl: '../../administracion/referencia-persona.css',
})
export class DetallesCliente {
  private readonly servicio = inject(ClienteService);
  protected readonly consulta = leerPorId(id => this.servicio.obtenerAdmin(id).pipe(map(r => r.result)));
  protected readonly navegacion = navegacionAdmin();
}
