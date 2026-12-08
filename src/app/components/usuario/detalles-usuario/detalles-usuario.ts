import { Component, inject } from '@angular/core';
import { UsuarioService } from '../../../services/usuario-service';
import { Rol } from '../../../models/rol';
import { leerPorId } from '../../administracion/registro-admin';
import { navegacionAdmin } from '../../administracion/accion-admin';

@Component({
  selector: 'app-detalles-usuario', standalone: false,
  templateUrl: './detalles-usuario.html', styleUrl: '../../administracion/referencia-persona.css',
})
export class DetallesUsuario {
  private readonly servicio = inject(UsuarioService);
  protected readonly consulta = leerPorId(id => this.servicio.obtenerAdmin(id));
  protected readonly navegacion = navegacionAdmin();
  protected readonly rol = Rol;
}
