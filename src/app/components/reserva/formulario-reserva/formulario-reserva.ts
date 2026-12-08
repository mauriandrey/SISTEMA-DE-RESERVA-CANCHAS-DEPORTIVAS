import { Component, OnChanges, inject, input } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { filter, map, merge, of, tap } from 'rxjs';
import { ErrorApi } from '../../../core/error-api';
import { leer } from '../../../core/lectura';
import { CanchaService } from '../../../services/cancha-service';
import { ahoraCampus, hora } from '../../../core/presentacion-reserva';
import { mensajeCampo } from '../../../core/validacion-acceso';
import { Disciplina } from '../../../models/disciplina';
import { EstadoReserva } from '../../../models/estado-reserva';
import { Rol } from '../../../models/rol';
import { DisciplinaService } from '../../../services/disciplina-service';
import { ReservaService } from '../../../services/reserva-service';
import { accionAdmin, navegacionAdmin } from '../../administracion/accion-admin';
import { cantidadPositiva, DatosReserva } from '../datos-reserva-admin';

type Linea = FormGroup<{ utileriaId: FormControl<number>; cantidad: FormControl<number | null> }>;

@Component({
  selector: 'app-formulario-reserva', standalone: false, templateUrl: './formulario-reserva.html',
  styleUrl: '../../administracion/formulario-admin.css',
})
export class FormularioReserva implements OnChanges {
  readonly datos = input.required<DatosReserva>();
  private readonly fb = inject(FormBuilder).nonNullable;
  private readonly servicioCanchas = inject(CanchaService);
  private readonly reservas = inject(ReservaService);
  private readonly navegacion = navegacionAdmin();
  protected readonly guia = inject(DisciplinaService);
  protected readonly accion = accionAdmin();
  protected readonly mensaje = mensajeCampo;
  protected readonly estado = EstadoReserva;
  protected readonly opcion = new FormControl<number | null>(null);
  protected readonly lineas = new FormArray<Linea>([]);
  protected readonly form = this.fb.group({
    responsableId: this.fb.control<number | null>(null, Validators.required),
    canchaId: this.fb.control<number | null>(null, Validators.required),
    disciplina: this.fb.control<Disciplina | null>(null, Validators.required),
    fecha: ['', [Validators.required, Validators.pattern(/^\d{4}-\d{2}-\d{2}$/)]],
    horaInicio: ['', [Validators.required, Validators.pattern(/^([01]\d|2[0-3]):00$/)]],
    duracion: this.fb.control<1 | 2>(1), estado: EstadoReserva.CONFIRMADA,
    utileria: this.lineas,
  }, { validators: g => {
    const { fecha, horaInicio } = g.value;
    return fecha && horaInicio && fecha + 'T' + horaInicio + ':00' < ahoraCampus() ? { pasado: true } : null;
  } });
  protected readonly c = this.form.controls;
  protected readonly hoy = ahoraCampus().slice(0, 10);
  protected readonly horarios = leer(() => {
    this.c.horaInicio.reset({ value: '', disabled: true });
    const { canchaId, disciplina, fecha, duracion } = this.form.getRawValue();
    if (!canchaId || !disciplina || this.c.fecha.invalid || fecha < this.hoy) return of(null);
    return this.servicioCanchas.disponibilidad({ fecha, disciplina, duracion }).pipe(
      map(respuesta => respuesta.canchas.find(item => item.cancha.id === canchaId)?.horarios ?? []),
      map(bloques => bloques.map(b => ({ inicio: hora(b.inicio), fin: hora(b.fin) }))),
      tap(bloques => { if (bloques.length) this.c.horaInicio.enable({ emitEvent: false }); }),
    );
  }, merge(this.c.canchaId.valueChanges, this.c.disciplina.valueChanges, this.c.fecha.valueChanges, this.c.duracion.valueChanges)
    .pipe(filter(() => !this.datos().reserva)));

  protected get intervaloSeleccionado(): boolean {
    const consulta = this.horarios.estado();
    return consulta.estado === 'listo' && !!consulta.datos?.some(b => b.inicio === this.c.horaInicio.value);
  }

  protected get clientes() { return this.datos().usuarios.filter(u => u.activo && u.rol === Rol.CLIENTE); }
  protected get canchas() { return this.datos().canchas.filter(c => c.activa); }
  protected get disciplinas() {
    return this.canchas.find(c => c.id === this.c.canchaId.value)?.disciplinasCompatibles ?? [];
  }
  protected compatibles() {
    const d = this.c.disciplina.value;
    return d ? this.datos().implementos.filter(u => u.activa && u.disciplinasCompatibles.includes(d)) : [];
  }
  protected opciones() {
    const elegidos = new Set(this.lineas.controls.map(l => l.controls.utileriaId.value));
    return this.compatibles().filter(u => !elegidos.has(u.id));
  }
  protected compatible(id: number) { return this.compatibles().some(u => u.id === id); }
  protected nombre(id: number) { return this.datos().implementos.find(u => u.id === id)?.nombre ?? 'Implemento ' + id; }

  ngOnChanges() {
    const r = this.datos().reserva;
    if (!r) {
      this.horarios.actualizar();
      return;
    }
    this.c.horaInicio.enable({ emitEvent: false });
    const canchaId = this.canchas.some(c => c.id === r.canchaId) ? r.canchaId : null;
    this.form.patchValue({
      responsableId: this.clientes.some(u => u.id === r.responsableId) ? r.responsableId : null,
      canchaId, disciplina: canchaId ? r.disciplina : null, fecha: r.fecha,
      horaInicio: hora(r.horaInicio), duracion: r.duracion, estado: r.estado,
    });
    this.lineas.clear();
    for (const detalle of r.utileria) this.agregarLinea(detalle.utileriaId, detalle.cantidad);
  }
  protected cambiarCancha() {
    const ds = this.disciplinas;
    if (!this.c.disciplina.value || !ds.includes(this.c.disciplina.value)) this.c.disciplina.setValue(ds.length === 1 ? ds[0] : null);
    this.opcion.reset();
  }
  private agregarLinea(utileriaId: number, cantidad: number) {
    this.lineas.push(this.fb.group({
      utileriaId, cantidad: new FormControl<number | null>(cantidad, cantidadPositiva),
    }));
  }
  protected agregar() {
    const id = this.opcion.value;
    if (id !== null && this.opciones().some(u => u.id === id)) this.agregarLinea(id, 1);
    this.opcion.reset();
  }
  protected guardar(elemento: HTMLFormElement) {
    this.form.updateValueAndValidity();
    this.form.markAllAsTouched();
    if (this.opcion.value !== null || this.form.invalid || this.lineas.controls.some(l => !this.compatible(l.controls.utileriaId.value))) {
      elemento.querySelector<HTMLElement>('input.ng-invalid, select.ng-invalid, [data-incompatible], [aria-invalid="true"]')?.focus();
      return;
    }
    const v = this.form.getRawValue();
    if (!v.responsableId || !v.canchaId || !v.disciplina) return;
    if (!this.datos().reserva && !this.intervaloSeleccionado) return;
    const utileria = v.utileria.map(l => ({ utileriaId: l.utileriaId, cantidad: l.cantidad! }));
    const datos = { responsableId: v.responsableId, canchaId: v.canchaId, disciplina: v.disciplina, fecha: v.fecha,
      horaInicio: v.horaInicio, duracion: v.duracion, utileria };
    const anterior = this.datos().reserva;
    if (anterior) {
      this.accion.enviar(this.reservas.actualizarAdmin(anterior.id, { ...datos, estado: v.estado }), r =>
        this.navegacion.volver(['/admin/reservas', r.id], 'Se guardaron la reserva y sus implementos.'), this.form);
    } else {
      const alta = this.reservas.crearAdmin({ ...datos, estado: EstadoReserva.CONFIRMADA }).pipe(
        tap({ error: (error: unknown) => {
          if (error instanceof ErrorApi && error.estado === 409) this.horarios.actualizar();
        } }),
      );
      this.accion.enviar(alta, respuesta => {
        const r = respuesta.body;
        if (r) this.navegacion.volver(['/admin/reservas', r.id], 'Se creó la reserva confirmada.');
        else this.navegacion.volver(['/admin/reservas'], 'Consulta el listado para verificar el alta.');
      }, this.form);
    }
  }
}
