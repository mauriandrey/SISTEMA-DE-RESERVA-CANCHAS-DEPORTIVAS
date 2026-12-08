import { Component, inject } from '@angular/core';
import { ClienteService } from '../../../services/cliente-service';
import { forkJoin, map } from 'rxjs';
import { UsuarioService } from '../../../services/usuario-service';
import { leerPorId } from '../../administracion/registro-admin';

@Component({
  selector: 'app-edit-cliente', standalone: false,
  templateUrl: './edit-cliente.html', styleUrl: './edit-cliente.css',
})
export class EditCliente {
  private readonly servicio = inject(ClienteService);
  private readonly usuarios = inject(UsuarioService);
  protected readonly consulta = leerPorId(id => forkJoin({
    perfil: this.servicio.obtenerAdmin(id), cuentas: this.usuarios.listarAdmin(),
  }).pipe(map(({ perfil, cuentas }) => ({
    cliente: perfil.result, vinculado: cuentas.some(cuenta => cuenta.clienteId === id),
  }))));
}
