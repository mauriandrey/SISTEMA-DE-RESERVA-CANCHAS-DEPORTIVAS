import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed, toObservable } from '@angular/core/rxjs-interop';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription, of } from 'rxjs';
import { leer, mensajeApi } from '../../../core/lectura';
import { ahoraCampus, fechaLocal, hora, idPositivo } from '../../../core/presentacion-reserva';
import { Bloque, CanchaResponse, DisponibilidadResponse } from '../../../models/cancha';
import { Disciplina } from '../../../models/disciplina';
import { CanchaService } from '../../../services/cancha-service';
import { DisciplinaService } from '../../../services/disciplina-service';
import { Seleccion, SeleccionReserva } from '../../../services/seleccion-reserva';
import { UtileriaService } from '../../../services/utileria-service';
import { SesionService } from '../../../services/sesion-service';

@Component({ selector: 'app-disponibilidad', standalone: false, templateUrl: './disponibilidad.html', styleUrl: './disponibilidad.css' })
export class Disponibilidad {
  private readonly servicio = inject(CanchaService);
  private readonly borrador = inject(SeleccionReserva);
  private readonly router = inject(Router);
  private readonly destruir = inject(DestroyRef);
  private readonly parametros = inject(ActivatedRoute).snapshot.queryParamMap;
  protected readonly sesion = inject(SesionService);
  protected readonly guia = inject(DisciplinaService);
  protected readonly disciplinas = Object.values(Disciplina);
  protected readonly hoy = ahoraCampus().slice(0, 10);
  protected readonly fechaLocal = fechaLocal;
  protected readonly hora = hora;
  protected readonly canchaPreferida = signal(idPositivo(this.parametros.get('cancha')));
  protected readonly form = inject(FormBuilder).nonNullable.group({
    fecha: [this.parametros.get('fecha') || this.hoy, Validators.required],
    disciplina: [this.disciplinas.find(d => d === this.parametros.get('disciplina')) ?? Disciplina.FUTBOL_11],
    duracion: [this.parametros.get('duracion') === '2' ? 2 as const : 1 as const],
  });
  protected readonly resultado = signal<DisponibilidadResponse | null>(null);
  protected readonly eleccion = signal<Seleccion | null>(null);
  protected readonly buscando = signal(false);
  protected readonly error = signal('');
  private readonly utileria = inject(UtileriaService);
  protected readonly inventario = leer(() => {
    const s = this.eleccion();
    return s && this.sesion.esAdmin() ? this.utileria.disponibilidad({ ...s.consulta, horaInicio: s.bloque.inicio }) : of(null);
  }, toObservable(this.eleccion));
  private peticion?: Subscription;

  constructor() {
    this.form.controls.disciplina.valueChanges.pipe(takeUntilDestroyed()).subscribe(() => this.canchaPreferida.set(0));
    this.form.valueChanges.pipe(takeUntilDestroyed()).subscribe(() => {
      this.peticion?.unsubscribe();
      this.buscando.set(false);
      this.resultado.set(null);
      this.eleccion.set(null);
      this.error.set('');
    });
  }

  protected buscar(): void {
    this.peticion?.unsubscribe();
    this.resultado.set(null);
    this.eleccion.set(null);
    const consulta = this.form.getRawValue();
    if (this.form.invalid || consulta.fecha < ahoraCampus().slice(0, 10)) {
      this.error.set('Selecciona hoy o una fecha posterior en el horario de Ecuador.');
      return;
    }
    this.error.set('');
    this.buscando.set(true);
    this.peticion = this.servicio.disponibilidad(consulta).pipe(takeUntilDestroyed(this.destruir)).subscribe({
      next: respuesta => {
        this.buscando.set(false);
        const canchas = respuesta.canchas.filter(c => c.horarios.length && (!this.canchaPreferida() || c.cancha.id === this.canchaPreferida()));
        this.resultado.set({ ...respuesta, canchas });
      },
      error: e => { this.buscando.set(false); this.error.set(mensajeApi(e)); },
    });
  }

  protected elegir(cancha: CanchaResponse, bloque: Bloque): void {
    this.eleccion.set({ consulta: this.form.getRawValue(), cancha, bloque });
  }

  protected continuar(): void {
    const seleccion = this.eleccion();
    if (!seleccion || this.sesion.esAdmin()) return;
    this.borrador.bloque.set(seleccion);
    void this.router.navigate(['/reservas/nueva']);
  }
}
