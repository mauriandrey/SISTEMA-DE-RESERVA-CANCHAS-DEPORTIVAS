import { Component, inject } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { forkJoin, map, of, switchMap, tap } from 'rxjs';
import { claveOpcional, confirmarClave, validarUsername } from '../../../core/formularios-personas';
import { mensajeCampo } from '../../../core/validacion-acceso';
import { ClienteResponse } from '../../../models/cliente';
import { Rol } from '../../../models/rol';
import { UsuarioResponse } from '../../../models/usuario';
import { ClienteService } from '../../../services/cliente-service';
import { UsuarioService } from '../../../services/usuario-service';
import { accionAdmin, navegacionAdmin } from '../../administracion/accion-admin';
import { leerPorId } from '../../administracion/registro-admin';

@Component({
  selector: 'app-edit-usuario', standalone: false,
  templateUrl: './edit-usuario.html', styleUrl: '../../administracion/formulario-admin.css',
})
export class EditUsuario {
  private readonly usuarios = inject(UsuarioService);
  private readonly clientes = inject(ClienteService);
  private readonly fb = inject(FormBuilder).nonNullable;
  private readonly navegacion = navegacionAdmin();
  protected readonly accion = accionAdmin();
  protected readonly rol = Rol;
  protected readonly mensajeCampo = mensajeCampo;
  protected readonly formulario = this.fb.group({
    username: ['', validarUsername], password: ['', claveOpcional], confirmacion: '',
    activo: true, clienteId: this.fb.control<number | null>(null, Validators.required),
  }, { validators: confirmarClave });
  protected readonly c = this.formulario.controls;
  protected readonly consulta = leerPorId(id => this.usuarios.obtenerAdmin(id).pipe(
    switchMap(cuenta => {
      const necesitaPerfil = cuenta.rol === Rol.CLIENTE && cuenta.clienteId === null;
      const perfiles = necesitaPerfil ? this.perfilesLibres() : of<ClienteResponse[]>([]);
      return perfiles.pipe(map(disponibles => ({ cuenta, necesitaPerfil, disponibles })));
    }),
    tap(({ cuenta, necesitaPerfil }) => {
      this.formulario.reset({ username: cuenta.username, activo: cuenta.activo, clienteId: cuenta.clienteId });
      if (necesitaPerfil) this.c.clienteId.enable();
      else this.c.clienteId.disable();
      if (cuenta.rol === Rol.ADMIN) {
        this.c.username.disable();
        this.c.activo.disable();
      } else {
        this.c.username.enable();
        this.c.activo.enable();
      }
    }),
  ));

  private perfilesLibres() {
    return forkJoin({ perfiles: this.clientes.listarAdmin(), cuentas: this.usuarios.listarAdmin() }).pipe(
      map(({ perfiles, cuentas }) => {
        const ocupados = new Set(cuentas.map(cuenta => cuenta.clienteId));
        return perfiles.result.filter(perfil => !ocupados.has(perfil.id));
      }),
    );
  }
  protected guardar(cuenta: UsuarioResponse, elemento: HTMLFormElement) {
    this.formulario.markAllAsTouched();
    if (this.formulario.invalid) {
      (elemento.querySelector<HTMLElement>('input.ng-invalid, select.ng-invalid') ?? elemento.querySelector<HTMLElement>('#confirmacion'))?.focus();
      return;
    }
    const { username, password, activo, clienteId } = this.formulario.getRawValue();
    const datos = cuenta.rol === Rol.ADMIN
      ? { username: cuenta.username, activo: true, clienteId: null }
      : { username, activo, clienteId: cuenta.clienteId ?? clienteId };
    this.accion.enviar(this.usuarios.actualizarAdmin(cuenta.id, { ...datos, ...(password ? { password } : {}) }), actualizada => {
      this.c.password.reset();
      this.c.confirmacion.reset();
      this.navegacion.volver(['/admin/usuarios', actualizada.id], 'Se guardaron los cambios de la cuenta.');
    }, this.formulario);
  }
}
