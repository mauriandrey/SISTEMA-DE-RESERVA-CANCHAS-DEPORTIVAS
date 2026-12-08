import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { forkJoin, map } from 'rxjs';
import { ReservaUtileriaService } from '../../../services/reserva-utileria-service';
import { UtileriaService } from '../../../services/utileria-service';
import { navegacionAdmin } from '../../administracion/accion-admin';
import { leerPorId } from '../../administracion/registro-admin';

@Component({
  selector: 'app-listar-reserva-utileria', standalone: false, templateUrl: './listar-reserva-utileria.html',
  styleUrl: './listar-reserva-utileria.css',
})
export class ListarReservaUtileria {
  protected readonly ruta = inject(ActivatedRoute);
  private readonly detalles = inject(ReservaUtileriaService);
  private readonly utileria = inject(UtileriaService);
  protected readonly navegacion = navegacionAdmin();
  protected readonly consulta = leerPorId(id => forkJoin({
    detalles: this.detalles.listar(id), catalogo: this.utileria.listarAdmin(),
  }).pipe(map(({ detalles, catalogo }) => {
    const nombres = new Map(catalogo.map(u => [u.id, u.nombre]));
    return detalles.map(d => {
      const nombre = nombres.get(d.utileriaId) ?? 'Implemento ' + d.utileriaId;
      return { clave: d.utileriaId, nombre, filtro: nombre, datos: [String(d.cantidad)] };
    });
  })));
}
