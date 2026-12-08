import { Component, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { forkJoin, map, of, switchMap, timer } from 'rxjs';
import { ahoraCampus, fechaLocal, hora } from '../../../core/presentacion-reserva';
import { ReservaResponse } from '../../../models/reserva';
import { CanchaService } from '../../../services/cancha-service';
import { DisciplinaService } from '../../../services/disciplina-service';
import { ReservaService } from '../../../services/reserva-service';
import { UsuarioService } from '../../../services/usuario-service';
import { accionAdmin, navegacionAdmin } from '../../administracion/accion-admin';
import { leerPorId } from '../../administracion/registro-admin';

@Component({
  selector: 'app-detalles-reserva', standalone: false, templateUrl: './detalles-reserva.html',
  styleUrl: './detalles-reserva.css',
})
export class DetallesReserva {
  private readonly reservas = inject(ReservaService);
  private readonly usuarios = inject(UsuarioService);
  private readonly canchas = inject(CanchaService);
  private readonly reloj = toSignal(timer(0, 1000).pipe(map(() => ahoraCampus())), { initialValue: ahoraCampus() });
  protected readonly guia = inject(DisciplinaService);
  protected readonly fechaLocal = fechaLocal;
  protected readonly hora = hora;
  protected readonly accion = accionAdmin();
  protected readonly aviso = signal(navegacionAdmin().aviso);
  protected readonly confirmar = signal(false);
  protected readonly consulta = leerPorId(id => {
    this.confirmar.set(false);
    return this.reservas.obtenerAdmin(id).pipe(switchMap(reserva => forkJoin({
      reserva: of(reserva), cancha: this.canchas.obtenerAdmin(reserva.canchaId),
      responsable: this.usuarios.obtenerAdmin(reserva.responsableId),
    })));
  });

  protected cancelable(r: ReservaResponse) {
    return r.estado === 'CONFIRMADA' && r.fecha + 'T' + hora(r.horaInicio) + ':00' > this.reloj();
  }
  protected cancelar(r: ReservaResponse) {
    if (!this.confirmar() || !this.cancelable(r)) return;
    this.aviso.set('');
    this.accion.enviar(this.reservas.cancelarAdmin(r.id), () => {
      this.aviso.set('Reserva cancelada. Se conserva su historial.');
      this.consulta.actualizar();
    });
  }
}
