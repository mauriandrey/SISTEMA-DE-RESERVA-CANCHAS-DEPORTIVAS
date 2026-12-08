import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { DisciplinaService } from '../../../services/disciplina-service';

@Component({
  selector: 'app-referencia-disciplina', standalone: false,
  templateUrl: './referencia-disciplina.html', styleUrl: './referencia-disciplina.css',
})
export class ReferenciaDisciplina {
  private readonly catalogo = inject(DisciplinaService);
  private readonly parametros = toSignal(inject(ActivatedRoute).paramMap, { requireSync: true });
  protected readonly disciplina = computed(() => this.catalogo.porClave(this.parametros().get('clave')));
}
