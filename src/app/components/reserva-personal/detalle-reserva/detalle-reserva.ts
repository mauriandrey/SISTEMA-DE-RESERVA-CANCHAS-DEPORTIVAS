import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { catchError, forkJoin, map, of, switchMap, timer } from 'rxjs';
import { leer, mensajeApi } from '../../../core/lectura';
import { ahoraCampus, fechaLocal, hora, idPositivo } from '../../../core/presentacion-reserva';
import { ReservaResponse } from '../../../models/reserva';
import { CanchaService } from '../../../services/cancha-service';
import { DisciplinaService } from '../../../services/disciplina-service';
import { ReservaService } from '../../../services/reserva-service';
import { UtileriaService } from '../../../services/utileria-service';

@Component({ selector: 'app-detalle-reserva', standalone: false, templateUrl: './detalle-reserva.html' })
export class DetalleReserva {
  private readonly ruta = inject(ActivatedRoute);
  private readonly canchas = inject(CanchaService);
  private readonly reservas = inject(ReservaService);
  private readonly utileria = inject(UtileriaService);
  private readonly vida = inject(DestroyRef);
  protected readonly guia = inject(DisciplinaService);
  protected readonly fechaLocal = fechaLocal;
  protected readonly hora = hora;
  protected readonly aviso = signal(inject(Router).currentNavigation()?.extras.info === 'reserva-creada' ? 'Reserva confirmada.' : '');
  protected readonly error = signal('');
  protected readonly confirmar = signal(false);
  protected readonly enviando = signal(false);
  private readonly reloj = toSignal(timer(0, 1000).pipe(map(() => ahoraCampus())), { initialValue: ahoraCampus() });

  protected readonly ficha = leer(() => {
    this.confirmar.set(false);
    const id = idPositivo(this.ruta.snapshot.paramMap.get('id'));
    return this.reservas.obtener(id).pipe(switchMap(reserva => forkJoin({
      reserva: of(reserva),
      cancha: this.canchas.obtener(reserva.canchaId).pipe(map(c => c.nombre), catchError(() => of('Cancha ' + reserva.canchaId))),
      nombres: reserva.utileria.length ? this.utileria.listar().pipe(map(filas => new Map(filas.map(u => [u.id, u.nombre]))), catchError(() => of(new Map<number, string>()))) : of(new Map<number, string>()),
    })));
  }, this.ruta.paramMap);

  protected cancelable(r: ReservaResponse): boolean {
    return r.estado === 'CONFIRMADA' && r.fecha + 'T' + hora(r.horaInicio) + ':00' > this.reloj();
  }

  protected cancelar(r: ReservaResponse): void {
    if (!this.confirmar() || !this.cancelable(r) || this.enviando()) return;
    this.enviando.set(true);
    this.aviso.set('');
    this.error.set('');
    this.reservas.cancelar(r.id).pipe(takeUntilDestroyed(this.vida)).subscribe({
      next: () => {
        this.enviando.set(false);
        this.aviso.set('Reserva cancelada. El intervalo quedó liberado.');
        this.ficha.actualizar();
      },
      error: e => {
        this.enviando.set(false);
        this.error.set(mensajeApi(e));
        this.ficha.actualizar();
      },
    });
  }
}
