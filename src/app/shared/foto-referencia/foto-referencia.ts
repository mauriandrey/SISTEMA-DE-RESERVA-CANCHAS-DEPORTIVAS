import { Component, input, signal } from '@angular/core';
import { DisciplinaReferencia } from '../../models/disciplina-referencia';

@Component({
  selector: 'app-foto-referencia', standalone: true,
  templateUrl: './foto-referencia.html', styleUrl: './foto-referencia.css',
})
export class FotoReferencia {
  readonly disciplina = input.required<DisciplinaReferencia>();
  readonly prioritaria = input(false);
  protected readonly imagenFallida = signal('');
}
