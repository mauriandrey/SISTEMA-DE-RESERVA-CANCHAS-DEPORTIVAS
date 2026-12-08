import { Component, inject } from '@angular/core';
import { HorarioAtencionService } from '../../../services/horario-atencion-service';
import { map } from 'rxjs';
import { leer } from '../../../core/lectura';
import { dias, hora } from '../../../core/presentacion-reserva';
import { navegacionAdmin } from '../../administracion/accion-admin';
@Component({ selector: 'app-listar-horario-atencion', standalone: false, templateUrl: './listar-horario-atencion.html' })
export class ListarHorarioAtencion {
  private readonly servicio = inject(HorarioAtencionService);
  protected readonly navegacion = navegacionAdmin();
  protected readonly consulta = leer(() => this.servicio.listarAdmin().pipe(
    map(registros => registros.map(registro => ({
      clave: registro.dia, nombre: dias[registro.dia],
      filtro: dias[registro.dia],
      datos: [hora(registro.apertura), hora(registro.cierre)],
    }))),
  ));
}
