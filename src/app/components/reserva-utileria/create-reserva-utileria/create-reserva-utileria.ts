import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { forkJoin } from 'rxjs';
import { ReservaService } from '../../../services/reserva-service';
import { UtileriaService } from '../../../services/utileria-service';
import { leerPorId } from '../../administracion/registro-admin';

@Component({
  selector: 'app-create-reserva-utileria', standalone: false, templateUrl: './create-reserva-utileria.html',
  styleUrl: './create-reserva-utileria.css',
})
export class CreateReservaUtileria {
  protected readonly ruta = inject(ActivatedRoute);
  private readonly reservas = inject(ReservaService);
  private readonly utileria = inject(UtileriaService);
  protected readonly consulta = leerPorId(id => forkJoin({
    reserva: this.reservas.obtenerAdmin(id), catalogo: this.utileria.listarAdmin(),
  }));
}
