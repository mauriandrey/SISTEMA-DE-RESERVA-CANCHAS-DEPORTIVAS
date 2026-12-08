import { tablaPaginada } from '../../../shared/controles-tabla/tabla-paginada';
import { Component, inject } from '@angular/core';
import { catchError, forkJoin, map, of, tap } from 'rxjs';
import { leer } from '../../../core/lectura';
import { fechaLocal, hora } from '../../../core/presentacion-reserva';
import { CanchaService } from '../../../services/cancha-service';
import { ReservaService } from '../../../services/reserva-service';
import { SeleccionReserva } from '../../../services/seleccion-reserva';

@Component({ selector: 'app-mis-reservas', standalone: false, templateUrl: './mis-reservas.html' })
export class MisReservas {
  private readonly reservas = inject(ReservaService);
  private readonly canchas = inject(CanchaService);
  private readonly borrador = inject(SeleccionReserva);
  protected readonly fechaLocal = fechaLocal;
  protected readonly hora = hora;
  protected readonly historial = leer(() => forkJoin({
    filas: this.reservas.misReservas().pipe(tap(() => {
      if (this.borrador.envio() === 'incierto') this.borrador.envio.set('libre');
    })),
    nombres: this.canchas.listar().pipe(map(filas => new Map(filas.map(c => [c.id, c.nombre]))), catchError(() => of(new Map<number, string>()))),
  }));
  protected readonly tabla = tablaPaginada(() => {
    const h = this.historial.estado();
    return h.estado === 'listo' ? h.datos.filas : [];
  }, r => {
    const h = this.historial.estado();
    const cancha = h.estado === 'listo' ? h.datos.nombres.get(r.canchaId) : '';
    return [r.id, cancha, fechaLocal(r.fecha), r.fecha, r.estado].join(' ');
  });
}
