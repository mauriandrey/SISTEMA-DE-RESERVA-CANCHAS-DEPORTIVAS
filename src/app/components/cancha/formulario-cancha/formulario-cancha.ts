import { Component, OnChanges, inject, input } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { mensajeCampo, obligatorio } from '../../../core/validacion-acceso';
import { CanchaResponse } from '../../../models/cancha';
import { CanchaService } from '../../../services/cancha-service';
import { accionAdmin, navegacionAdmin } from '../../administracion/accion-admin';
import { TipoCancha } from '../../../models/tipo-cancha';
import { Superficie } from '../../../models/superficie';
import { tiposCancha, superficieTexto } from '../../administracion/presentacion-instalaciones';

@Component({
  selector: 'app-formulario-cancha', standalone: false, templateUrl: './formulario-cancha.html',
  styleUrl: '../../administracion/formulario-admin.css',
})
export class FormularioCancha implements OnChanges {
  readonly inicial = input<CanchaResponse>();
  private readonly fb = inject(FormBuilder).nonNullable;
  private readonly servicio = inject(CanchaService);
  private readonly navegacion = navegacionAdmin();
  protected readonly accion = accionAdmin();
  protected readonly mensaje = mensajeCampo;
  protected readonly tipos = tiposCancha;
  protected readonly opcionesTipo = Object.values(TipoCancha);
  protected readonly superficies = Object.values(Superficie);
  protected readonly superficieTexto = superficieTexto;
  protected readonly form = this.fb.group({
    nombre: ['', [obligatorio, Validators.maxLength(100)]],
    tipo: this.fb.control<TipoCancha | null>(null, Validators.required),
    superficie: this.fb.control<Superficie | null>(null),
    activa: true,
  });
  protected readonly campos = this.form.controls;

  ngOnChanges() {
    const dato = this.inicial();
    if (dato) this.form.patchValue(dato);
    this.ajustarSuperficie();
  }

  protected ajustarSuperficie() {
    const { tipo, superficie } = this.form.controls;
    const fija = tipo.value === TipoCancha.FUTBOL_11 ? Superficie.NATURAL :
      tipo.value === TipoCancha.FUTBOL_6 ? Superficie.SINTETICA : null;
    if (fija) {
      superficie.setValue(fija);
      superficie.disable();
    } else {
      superficie.enable();
    }
  }

  protected guardar(elemento: HTMLFormElement) {
    this.form.markAllAsTouched();
    if (this.form.invalid) {
      elemento.querySelector<HTMLElement>('[aria-invalid="true"], input.ng-invalid, select.ng-invalid')?.focus();
      return;
    }
    const valor = this.form.getRawValue();
    if (!valor.tipo) return;
    const datos = { ...valor, tipo: valor.tipo, nombre: valor.nombre.trim() };
    const anterior = this.inicial();
    if (anterior) {
      this.accion.enviar(this.servicio.actualizarAdmin(anterior.id, datos), guardado =>
        this.navegacion.volver(['/admin/canchas', guardado.id], 'Se guardaron los cambios.'), this.form);
    } else {
      this.accion.enviar(this.servicio.crearAdmin(datos), respuesta => {
        const registro = respuesta.body;
        if (registro) this.navegacion.volver(['/admin/canchas', registro.id], 'Se creó el registro.');
        else this.navegacion.volver(['/admin/canchas'], 'Consulta el listado para verificar el alta.');
      }, this.form);
    }
  }
}
