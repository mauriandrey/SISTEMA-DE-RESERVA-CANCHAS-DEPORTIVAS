import { Component, inject } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { confirmarClave, controlesAcceso, controlesPerfil } from '../../../core/formularios-personas';
import { mensajeCampo } from '../../../core/validacion-acceso';
import { UsuarioService } from '../../../services/usuario-service';
import { accionAdmin, navegacionAdmin } from '../../administracion/accion-admin';

@Component({
  selector: 'app-create-usuario', standalone: false,
  templateUrl: './create-usuario.html', styleUrl: '../../administracion/formulario-admin.css',
})
export class CreateUsuario {
  private readonly servicio = inject(UsuarioService);
  private readonly fb = inject(FormBuilder).nonNullable;
  private readonly navegacion = navegacionAdmin();
  protected readonly accion = accionAdmin();
  protected readonly mensajeCampo = mensajeCampo;
  protected readonly formulario = this.fb.group({
    ...controlesPerfil(this.fb, true), ...controlesAcceso(this.fb),
  }, { validators: confirmarClave });
  protected readonly c = this.formulario.controls;

  protected guardar(elemento: HTMLFormElement) {
    this.formulario.markAllAsTouched();
    if (this.formulario.invalid) {
      (elemento.querySelector<HTMLInputElement>('input.ng-invalid') ?? elemento.querySelector<HTMLInputElement>('#confirmacion'))?.focus();
      return;
    }
    const { confirmacion, ...datos } = this.formulario.getRawValue();
    this.accion.enviar(this.servicio.crearAdmin(datos), respuesta => {
      this.formulario.reset();
      const cuenta = respuesta.body;
      if (cuenta) this.navegacion.volver(['/admin/usuarios', cuenta.id], 'Se crearon la cuenta CLIENTE y su perfil.');
      else this.navegacion.volver(['/admin/usuarios'], 'Revisa el listado para comprobar el alta.');
    }, this.formulario);
  }
}
