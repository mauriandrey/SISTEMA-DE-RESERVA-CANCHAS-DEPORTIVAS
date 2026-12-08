import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { map, throwError } from 'rxjs';
import { leer } from '../../../core/lectura';
import { dias, hora } from '../../../core/presentacion-reserva';
import { DiaSemana } from '../../../models/dia-semana';
import { HorarioAtencionService } from '../../../services/horario-atencion-service';

@Component({ selector: 'app-horarios-publicados', standalone: false, templateUrl: './horarios-publicados.html' })
export class HorariosPublicados {
  protected readonly ruta = inject(ActivatedRoute);
  private readonly servicio = inject(HorarioAtencionService);
  protected readonly dias = dias;
  protected readonly hora = hora;
  protected readonly consulta = leer(() => {
    const clave = this.ruta.snapshot.paramMap.get('dia');
    if (!clave) return this.servicio.listar();
    const dia = Object.values(DiaSemana).find(d => d === clave);
    return dia ? this.servicio.obtener(dia).pipe(map(ficha => [ficha])) : throwError(() => new Error('Día inválido'));
  }, this.ruta.paramMap);
}
