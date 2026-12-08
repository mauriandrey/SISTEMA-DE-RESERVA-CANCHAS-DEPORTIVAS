import { Component, inject } from '@angular/core';
import { UsuarioService } from '../../../services/usuario-service';
import { map } from 'rxjs';
import { leer } from '../../../core/lectura';
import { Rol } from '../../../models/rol';
import { navegacionAdmin } from '../../administracion/accion-admin';

@Component({
  selector: 'app-listar-usuario', standalone: false,
  templateUrl: './listar-usuario.html', styleUrl: './listar-usuario.css',
})
export class ListarUsuario {
  private readonly servicio = inject(UsuarioService);
  protected readonly navegacion = navegacionAdmin();
  protected readonly consulta = leer(() => this.servicio.listarAdmin().pipe(
    map(cuentas => cuentas.map(registro => ({
      clave: registro.id, nombre: registro.username,
      filtro: registro.activo ? 'Activa' : 'Inactiva',
      datos: [registro.rol, registro.activo ? 'Activa' : 'Inactiva', registro.clienteId ? 'Perfil ' + registro.clienteId : 'Sin perfil'],
      protegerBorrado: registro.rol === Rol.ADMIN,
    }))),
  ));
}
