import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-pagina-informativa', standalone: false,
  templateUrl: './pagina-informativa.html', styleUrl: './pagina-informativa.css',
})
export class PaginaInformativa {
  protected readonly pagina = toSignal(inject(ActivatedRoute).data, { requireSync: true });
}
