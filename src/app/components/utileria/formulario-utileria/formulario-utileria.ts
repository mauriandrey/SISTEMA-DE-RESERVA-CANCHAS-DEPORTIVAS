import { Component, OnChanges, inject, input } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { mensajeCampo, obligatorio } from '../../../core/validacion-acceso';
import { UtileriaResponse } from '../../../models/utileria';
import { UtileriaService } from '../../../services/utileria-service';
import { accionAdmin, navegacionAdmin } from '../../administracion/accion-admin';
import { Disciplina } from '../../../models/disciplina';
import { TipoImplemento } from '../../../models/tipo-implemento';
import { DisciplinaService } from '../../../services/disciplina-service';
import { tiposImplemento } from '../../administracion/presentacion-instalaciones';
import { validarExistencias } from '../../administracion/validar-existencias';

@Component({
  selector: 'app-formulario-utileria', standalone: false, templateUrl: './formulario-utileria.html',
  styleUrl: '../../administracion/formulario-admin.css',
})
export class FormularioUtileria implements OnChanges {
  readonly inicial = input<UtileriaResponse>();
  private readonly fb = inject(FormBuilder).nonNullable;
  private readonly servicio = inject(UtileriaService);
  private readonly navegacion = navegacionAdmin();
  protected readonly accion = accionAdmin();
  protected readonly mensaje = mensajeCampo;
  protected readonly tipos = tiposImplemento;
  protected readonly opcionesTipo = Object.values(TipoImplemento);
  protected readonly disciplinas = Object.values(Disciplina);
  protected readonly guia = inject(DisciplinaService);
  protected readonly form = this.fb.group({
    nombre: ['', [obligatorio, Validators.maxLength(100)]],
    tipo: this.fb.control<TipoImplemento | null>(null, Validators.required),
    existencias: this.fb.control<number | null>(null, validarExistencias),
    disciplinasCompatibles: this.fb.control<Disciplina[]>([], Validators.required),
    activa: true,
  });
  protected readonly campos = this.form.controls;

  ngOnChanges() {
    const dato = this.inicial();
    if (dato) this.form.patchValue(dato);
  }

  protected elegir(disciplina: Disciplina, marcada: boolean) {
    const campo = this.form.controls.disciplinasCompatibles;
    campo.setValue(marcada ? [...campo.value, disciplina] : campo.value.filter(d => d !== disciplina));
    campo.markAsTouched();
  }

  protected guardar(elemento: HTMLFormElement) {
    this.form.markAllAsTouched();
    if (this.form.invalid) {
      elemento.querySelector<HTMLElement>('[aria-invalid="true"], input.ng-invalid, select.ng-invalid')?.focus();
      return;
    }
    const valor = this.form.getRawValue();
    if (!valor.tipo || valor.existencias === null) return;
    const datos = { ...valor, tipo: valor.tipo, nombre: valor.nombre.trim(), existencias: valor.existencias };
    const anterior = this.inicial();
    if (anterior) {
      this.accion.enviar(this.servicio.actualizarAdmin(anterior.id, datos), guardado =>
        this.navegacion.volver(['/admin/utileria', guardado.id], 'Se guardaron los cambios.'), this.form);
    } else {
      this.accion.enviar(this.servicio.crearAdmin(datos), respuesta => {
        const registro = respuesta.body;
        if (registro) this.navegacion.volver(['/admin/utileria', registro.id], 'Se creó el registro.');
        else this.navegacion.volver(['/admin/utileria'], 'Consulta el listado para verificar el alta.');
      }, this.form);
    }
  }
}
