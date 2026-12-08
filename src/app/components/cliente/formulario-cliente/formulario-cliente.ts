import { Component, OnChanges, inject, input } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { obligatorio } from '../../../core/validacion-acceso';
import { controlesPerfil } from '../../../core/formularios-personas';
import { ClienteResponse } from '../../../models/cliente';
import { ClienteService } from '../../../services/cliente-service';
import { accionAdmin, navegacionAdmin } from '../../administracion/accion-admin';

@Component({
  selector: 'app-formulario-cliente', standalone: false,
  templateUrl: './formulario-cliente.html', styleUrl: '../../administracion/formulario-admin.css',
})
export class FormularioCliente implements OnChanges {
  readonly vinculado = input(false);
  readonly inicial = input<ClienteResponse>();
  private readonly servicio = inject(ClienteService);
  private readonly fb = inject(FormBuilder).nonNullable;
  private readonly navegacion = navegacionAdmin();
  protected readonly accion = accionAdmin();
  protected readonly formulario = this.fb.group(controlesPerfil(this.fb, false));

  ngOnChanges() {
    const telefono = this.formulario.controls.telefono;
    if (this.vinculado()) telefono.addValidators(obligatorio);
    else telefono.removeValidators(obligatorio);
    telefono.updateValueAndValidity();
    const cliente = this.inicial();
    if (cliente) this.formulario.reset({ ...cliente, telefono: cliente.telefono ?? '' });
  }
  protected guardar(elemento: HTMLFormElement) {
    this.formulario.markAllAsTouched();
    if (this.formulario.invalid) {
      elemento.querySelector<HTMLInputElement>('input.ng-invalid')?.focus();
      return;
    }
    const valor = this.formulario.getRawValue();
    const datos = { ...valor, telefono: valor.telefono || null };
    const cliente = this.inicial();
    if (cliente) {
      this.accion.enviar(this.servicio.actualizarAdmin(cliente.id, datos), respuesta =>
        this.navegacion.volver(['/admin/clientes', respuesta.result.id], respuesta.message), this.formulario);
    } else {
      this.accion.enviar(this.servicio.crearAdmin(datos), respuesta => {
        const alta = respuesta.body;
        if (alta) this.navegacion.volver(['/admin/clientes', alta.result.id], alta.message);
        else this.navegacion.volver(['/admin/clientes'], 'Revisa el listado para comprobar el alta.');
      }, this.formulario);
    }
  }
}
