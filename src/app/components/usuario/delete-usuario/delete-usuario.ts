import { Component, inject } from '@angular/core';
import { UsuarioService } from '../../../services/usuario-service';
import { Rol } from '../../../models/rol';
import { leerPorId } from '../../administracion/registro-admin';
import { UsuarioResponse } from '../../../models/usuario';
import { accionAdmin, navegacionAdmin } from '../../administracion/accion-admin';

@Component({
  selector: 'app-delete-usuario', standalone: false,
  templateUrl: './delete-usuario.html', styleUrl: './delete-usuario.css',
})
export class DeleteUsuario {
  private readonly servicio = inject(UsuarioService);
  protected readonly consulta = leerPorId(id => this.servicio.obtenerAdmin(id));
  protected readonly accion = accionAdmin();
  private readonly navegacion = navegacionAdmin();
  protected readonly rol = Rol;

  protected eliminar(registro: UsuarioResponse) {
    if (registro.rol === Rol.ADMIN) return;
    this.accion.enviar(this.servicio.eliminarAdmin(registro.id), () =>
      this.navegacion.volver(['/admin/usuarios'], 'Se eliminó la cuenta. El perfil de cliente se conserva.'));
  }
}
