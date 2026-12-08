import { Component, inject } from '@angular/core';
import { ClienteService } from '../../../services/cliente-service';
import { map } from 'rxjs';
import { leer } from '../../../core/lectura';
import { navegacionAdmin } from '../../administracion/accion-admin';

@Component({
  selector: 'app-listar-cliente', standalone: false,
  templateUrl: './listar-cliente.html', styleUrl: './listar-cliente.css',
})
export class ListarCliente {
  private readonly servicio = inject(ClienteService);
  protected readonly navegacion = navegacionAdmin();
  protected readonly consulta = leer(() => this.servicio.listarAdmin().pipe(
    map(respuesta => respuesta.result.map(registro => ({
      clave: registro.id, nombre: registro.nombres + ' ' + registro.apellidos,
      filtro: registro.apellidos,
      datos: [registro.cedula, registro.email],
    }))),
  ));
}
