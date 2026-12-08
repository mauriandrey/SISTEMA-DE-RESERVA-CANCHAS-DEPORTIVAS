import { tablaPaginada } from '../../../shared/controles-tabla/tabla-paginada';
import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ErrorApi } from '../../../core/error-api';
import { CanchaResponse } from '../../../models/cancha';
import { CanchaService } from '../../../services/cancha-service';
import { DisciplinaService } from '../../../services/disciplina-service';

type EstadoCatalogo =
  | { estado: 'inicial' | 'cargando' }
  | { estado: 'listo'; canchas: CanchaResponse[] }
  | { estado: 'error'; mensaje: string };

@Component({
  selector: 'app-explorar-canchas', standalone: false,
  templateUrl: './explorar-canchas.html', styleUrl: './explorar-canchas.css',
})
export class ExplorarCanchas {
  private readonly canchas = inject(CanchaService);
  private readonly destruccion = inject(DestroyRef);
  protected readonly disciplinas = inject(DisciplinaService).disciplinas;
  protected readonly catalogo = signal<EstadoCatalogo>({ estado: 'inicial' });

  protected readonly tabla = tablaPaginada(() => {
    const c = this.catalogo();
    return c.estado === 'listo' ? c.canchas : [];
  }, cancha => cancha.nombre + ' ' + cancha.disciplinasCompatibles.join(' '));

  protected alAlternar(abierto: boolean): void {
    if (abierto && this.catalogo().estado === 'inicial') this.consultar();
  }

  protected consultar(): void {
    if (this.catalogo().estado === 'cargando') return;
    this.catalogo.set({ estado: 'cargando' });
    this.canchas.listar().pipe(takeUntilDestroyed(this.destruccion)).subscribe({
      next: canchas => this.catalogo.set({ estado: 'listo', canchas }),
      error: (error: unknown) => this.catalogo.set({
        estado: 'error',
        mensaje: error instanceof ErrorApi ? error.message : 'No se pudo cargar el catálogo.',
      }),
    });
  }
}
