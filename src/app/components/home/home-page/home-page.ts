import { Component, inject } from '@angular/core';
import { DisciplinaService } from '../../../services/disciplina-service';

@Component({
  selector: 'app-home-page', standalone: false,
  templateUrl: './home-page.html', styleUrl: './home-page.css',
})
export class HomePage {
  private readonly catalogo = inject(DisciplinaService);
  protected readonly portada = this.catalogo.porClave('futbol-11')!;
  protected readonly destacadas = this.catalogo.disciplinas.slice(0, 3);
}
