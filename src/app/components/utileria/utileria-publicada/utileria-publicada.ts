import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { map } from 'rxjs';
import { leer } from '../../../core/lectura';
import { idPositivo } from '../../../core/presentacion-reserva';
import { DisciplinaService } from '../../../services/disciplina-service';
import { UtileriaService } from '../../../services/utileria-service';

@Component({ selector: 'app-utileria-publicada', standalone: false, templateUrl: './utileria-publicada.html' })
export class UtileriaPublicada {
  protected readonly ruta = inject(ActivatedRoute);
  protected readonly guia = inject(DisciplinaService);
  private readonly servicio = inject(UtileriaService);
  protected readonly consulta = leer(() => {
    const id = this.ruta.snapshot.paramMap.get('id');
    return id === null ? this.servicio.listar() : this.servicio.obtener(idPositivo(id)).pipe(map(ficha => [ficha]));
  }, this.ruta.paramMap);
}
