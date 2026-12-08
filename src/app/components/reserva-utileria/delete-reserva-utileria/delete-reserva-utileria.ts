import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { forkJoin } from 'rxjs';
import { ReservaUtileriaService } from '../../../services/reserva-utileria-service';
import { ReservaService } from '../../../services/reserva-service';
import { UtileriaService } from '../../../services/utileria-service';
import { accionAdmin, navegacionAdmin } from '../../administracion/accion-admin';
import { inicioPasado, leerPorImplemento } from '../../reserva/datos-reserva-admin';

@Component({
  selector: 'app-delete-reserva-utileria', standalone: false, templateUrl: './delete-reserva-utileria.html',
  styleUrl: './delete-reserva-utileria.css',
})
export class DeleteReservaUtileria {
  protected readonly ruta = inject(ActivatedRoute);
  protected readonly inicioPasado = inicioPasado;
  private readonly reservas = inject(ReservaService);
  private readonly detalles = inject(ReservaUtileriaService);
  private readonly utileria = inject(UtileriaService);
  private readonly navegacion = navegacionAdmin();
  protected readonly accion = accionAdmin();
  protected readonly consulta = leerPorImplemento((id, utileriaId) => forkJoin({
    reserva: this.reservas.obtenerAdmin(id), detalle: this.detalles.obtener(id, utileriaId), implemento: this.utileria.obtenerAdmin(utileriaId),
  }));
  protected eliminar(id: number, utileriaId: number) {
    this.accion.enviar(this.detalles.eliminar(id, utileriaId), () =>
      this.navegacion.volver(['/admin/reservas', id, 'utileria'], 'Se retiró el implemento. La reserva se conserva.'));
  }
}
