import { Component, inject } from '@angular/core';
import { forkJoin, map } from 'rxjs';
import { leer } from '../../../core/lectura';
import { fechaLocal, hora } from '../../../core/presentacion-reserva';
import { CanchaService } from '../../../services/cancha-service';
import { ReservaService } from '../../../services/reserva-service';
import { UsuarioService } from '../../../services/usuario-service';
import { navegacionAdmin } from '../../administracion/accion-admin';

@Component({
  selector: 'app-listar-reserva', standalone: false, templateUrl: './listar-reserva.html',
  styleUrl: './listar-reserva.css',
})
export class ListarReserva {
  private readonly reservas = inject(ReservaService);
  private readonly usuarios = inject(UsuarioService);
  private readonly canchas = inject(CanchaService);
  protected readonly navegacion = navegacionAdmin();
  protected readonly consulta = leer(() => forkJoin({
    reservas: this.reservas.listarAdmin(), usuarios: this.usuarios.listarAdmin(), canchas: this.canchas.listarAdmin(),
  }).pipe(map(({ reservas, usuarios, canchas }) => {
    const responsables = new Map(usuarios.map(u => [u.id, u.username]));
    const nombres = new Map(canchas.map(c => [c.id, c.nombre]));
    return reservas.map(r => ({
      clave: r.id, nombre: 'Reserva #' + r.id,
      filtro: r.estado,
      datos: [responsables.get(r.responsableId) ?? 'Cuenta ' + r.responsableId, nombres.get(r.canchaId) ?? 'Cancha ' + r.canchaId,
        fechaLocal(r.fecha) + ' · ' + hora(r.horaInicio) + ' a ' + hora(r.horaFin), r.estado],
    }));
  })));
}
