import { Component, OnChanges, inject, input } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { mensajeCampo } from '../../../core/validacion-acceso';
import { HorarioAtencionResponse } from '../../../models/horario-atencion';
import { HorarioAtencionService } from '../../../services/horario-atencion-service';
import { accionAdmin, navegacionAdmin } from '../../administracion/accion-admin';
import { DiaSemana } from '../../../models/dia-semana';
import { dias, hora } from '../../../core/presentacion-reserva';

@Component({
  selector: 'app-formulario-horario-atencion', standalone: false, templateUrl: './formulario-horario-atencion.html',
  styleUrl: '../../administracion/formulario-admin.css',
})
export class FormularioHorarioAtencion implements OnChanges {
  readonly inicial = input<HorarioAtencionResponse>();
  private readonly fb = inject(FormBuilder).nonNullable;
  private readonly servicio = inject(HorarioAtencionService);
  private readonly navegacion = navegacionAdmin();
  protected readonly accion = accionAdmin();
  protected readonly mensaje = mensajeCampo;
  protected readonly dias = dias;
  protected readonly opcionesDia = Object.values(DiaSemana);
  protected readonly form = this.fb.group({
    dia: this.fb.control<DiaSemana | null>(null, Validators.required),
    apertura: ['', [Validators.required, Validators.pattern(/^([01]\d|2[0-3]):[0-5]\d$/)]],
    cierre: ['', [Validators.required, Validators.pattern(/^([01]\d|2[0-3]):[0-5]\d$/)]],
  }, { validators: grupo => {
    const { apertura, cierre } = grupo.value;
    return apertura && cierre && apertura >= cierre ? { intervalo: true } : null;
  } });
  protected readonly campos = this.form.controls;

  ngOnChanges() {
    const dato = this.inicial();
    if (dato) {
      this.form.patchValue({ dia: dato.dia, apertura: hora(dato.apertura), cierre: hora(dato.cierre) });
      this.campos.dia.disable();
    }
  }

  protected guardar(elemento: HTMLFormElement) {
    this.form.markAllAsTouched();
    if (this.form.invalid) {
      elemento.querySelector<HTMLElement>('[aria-invalid="true"], input.ng-invalid, select.ng-invalid, #cierre')?.focus();
      return;
    }
    const valor = this.form.getRawValue();
    if (!valor.dia) return;
    const datos = { apertura: valor.apertura, cierre: valor.cierre };
    const anterior = this.inicial();
    if (anterior) {
      this.accion.enviar(this.servicio.actualizarAdmin(anterior.dia, datos), guardado =>
        this.navegacion.volver(['/admin/horarios', guardado.dia], 'Se guardaron los cambios.'), this.form);
    } else {
      this.accion.enviar(this.servicio.crearAdmin({ ...datos, dia: valor.dia }), respuesta => {
        const registro = respuesta.body;
        if (registro) this.navegacion.volver(['/admin/horarios', registro.dia], 'Se creó el registro.');
        else this.navegacion.volver(['/admin/horarios'], 'Consulta el listado para verificar el alta.');
      }, this.form);
    }
  }
}
