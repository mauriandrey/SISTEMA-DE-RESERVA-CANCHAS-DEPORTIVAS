import { Component, input } from '@angular/core';
import { DisciplinaReferencia } from '../../models/disciplina-referencia';

@Component({
  selector: 'app-lista-disciplinas', standalone: false,
  templateUrl: './lista-disciplinas.html', styleUrl: './lista-disciplinas.css',
})
export class ListaDisciplinas {
  readonly disciplinas = input.required<readonly DisciplinaReferencia[]>();
}
