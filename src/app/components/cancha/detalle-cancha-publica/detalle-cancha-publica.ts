import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { tap } from 'rxjs';
import { leer } from '../../../core/lectura';
import { idPositivo } from '../../../core/presentacion-reserva';
import { Disciplina } from '../../../models/disciplina';
import { CanchaService } from '../../../services/cancha-service';
import { DisciplinaService } from '../../../services/disciplina-service';

@Component({ selector: 'app-detalle-cancha-publica', standalone: false, templateUrl: './detalle-cancha-publica.html' })
export class DetalleCanchaPublica {
  private readonly ruta = inject(ActivatedRoute);
  private readonly canchas = inject(CanchaService);
  protected readonly guia = inject(DisciplinaService);
  protected readonly disciplina = signal<Disciplina | null>(null);
  protected readonly ficha = leer(() => this.canchas.obtener(idPositivo(this.ruta.snapshot.paramMap.get('id'))).pipe(
    tap(c => this.disciplina.set(c.disciplinasCompatibles[0] ?? null)),
  ), this.ruta.paramMap);
}
