import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { forkJoin } from 'rxjs';
import { ReservaService } from '../../../services/reserva-service';
import { UtileriaService } from '../../../services/utileria-service';
import { ReservaUtileriaService } from '../../../services/reserva-utileria-service';
import { DisciplinaService } from '../../../services/disciplina-service';
import { navegacionAdmin } from '../../administracion/accion-admin';
import { leerPorImplemento } from '../../reserva/datos-reserva-admin';

@Component({
  selector: 'app-detalles-reserva-utileria', standalone: false, templateUrl: './detalles-reserva-utileria.html',
  styleUrl: './detalles-reserva-utileria.css',
})
export class DetallesReservaUtileria {
  protected readonly ruta = inject(ActivatedRoute);
  private readonly reservas = inject(ReservaService);
  private readonly detalles = inject(ReservaUtileriaService);
  private readonly utileria = inject(UtileriaService);
  protected readonly navegacion = navegacionAdmin();
  protected readonly guia = inject(DisciplinaService);
  protected readonly consulta = leerPorImplemento((id, utileriaId) => forkJoin({
    reserva: this.reservas.obtenerAdmin(id), implemento: this.utileria.obtenerAdmin(utileriaId),
    detalle: this.detalles.obtener(id, utileriaId),
  }));
}
