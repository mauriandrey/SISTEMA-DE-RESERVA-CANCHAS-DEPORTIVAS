import { Component, OnChanges, inject, input } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { mensajeCampo } from '../../../core/validacion-acceso';
import { ReservaResponse } from '../../../models/reserva';
import { ReservaUtileriaResponse } from '../../../models/reserva-utileria';
import { UtileriaResponse } from '../../../models/utileria';
import { ReservaUtileriaService } from '../../../services/reserva-utileria-service';
import { accionAdmin, navegacionAdmin } from '../../administracion/accion-admin';
import { cantidadPositiva, inicioPasado } from '../../reserva/datos-reserva-admin';

@Component({
  selector: 'app-formulario-reserva-utileria', standalone: false, templateUrl: './formulario-reserva-utileria.html',
  styleUrl: '../../administracion/formulario-admin.css',
})
export class FormularioReservaUtileria implements OnChanges {
  readonly reserva = input.required<ReservaResponse>();
  readonly catalogo = input.required<UtileriaResponse[]>();
  readonly detalle = input<ReservaUtileriaResponse>();
  private readonly detalles = inject(ReservaUtileriaService);
  private readonly fb = inject(FormBuilder);
  private readonly navegacion = navegacionAdmin();
  protected readonly accion = accionAdmin();
  protected readonly mensaje = mensajeCampo;
  protected readonly form = this.fb.group({
    utileriaId: this.fb.control<number | null>(null, Validators.required),
    cantidad: this.fb.control<number | null>(1, cantidadPositiva),
  });
  protected readonly c = this.form.controls;
  protected get opciones() {
    const r = this.reserva();
    const usados = new Set(r.utileria.map(d => d.utileriaId));
    return this.catalogo().filter(u => u.activa && u.disciplinasCompatibles.includes(r.disciplina) && !usados.has(u.id));
  }
  protected get nombre() {
    return this.catalogo().find(u => u.id === this.detalle()?.utileriaId)?.nombre;
  }
  protected get iniciada() {
    return inicioPasado(this.reserva());
  }
  ngOnChanges() {
    const detalle = this.detalle();
    this.form.reset({ utileriaId: detalle?.utileriaId ?? null, cantidad: detalle?.cantidad ?? 1 });
  }
  protected guardar(elemento: HTMLFormElement) {
    this.form.markAllAsTouched();
    if (this.iniciada || this.form.invalid) {
      elemento.querySelector<HTMLElement>('input.ng-invalid, select.ng-invalid')?.focus();
      return;
    }
    const { cantidad, utileriaId } = this.form.getRawValue();
    if (cantidad === null || utileriaId === null) return;
    const reservaId = this.reserva().id;
    const detalle = this.detalle();
    if (detalle) {
      this.accion.enviar(this.detalles.cambiarCantidad(reservaId, detalle.utileriaId, { cantidad }), reserva =>
        this.navegacion.volver(['/admin/reservas', reserva.id, 'utileria', detalle.utileriaId], 'Se actualizó la cantidad.'), this.form);
    } else {
      this.accion.enviar(this.detalles.agregar(reservaId, { utileriaId, cantidad }), respuesta => {
        const reserva = respuesta.body;
        if (reserva) this.navegacion.volver(['/admin/reservas', reserva.id, 'utileria', utileriaId], 'Se agregó el implemento a la reserva.');
        else this.navegacion.volver(['/admin/reservas', reservaId, 'utileria'], 'Consulta la lista para verificar el alta.');
      }, this.form);
    }
  }
}
