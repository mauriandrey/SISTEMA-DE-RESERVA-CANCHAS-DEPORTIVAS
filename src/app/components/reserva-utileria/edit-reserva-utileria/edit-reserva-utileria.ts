import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { forkJoin } from 'rxjs';
import { ReservaService } from '../../../services/reserva-service';
import { UtileriaService } from '../../../services/utileria-service';
import { ReservaUtileriaService } from '../../../services/reserva-utileria-service';
import { leerPorImplemento } from '../../reserva/datos-reserva-admin';

@Component({
  selector: 'app-edit-reserva-utileria', standalone: false, templateUrl: './edit-reserva-utileria.html',
  styleUrl: './edit-reserva-utileria.css',
})
export class EditReservaUtileria {
  protected readonly ruta = inject(ActivatedRoute);
  private readonly reservas = inject(ReservaService);
  private readonly utileria = inject(UtileriaService);
  private readonly detalles = inject(ReservaUtileriaService);
  protected readonly consulta = leerPorImplemento((id, utileriaId) => forkJoin({
    reserva: this.reservas.obtenerAdmin(id), catalogo: this.utileria.listarAdmin(),
    detalle: this.detalles.obtener(id, utileriaId),
  }));
}
