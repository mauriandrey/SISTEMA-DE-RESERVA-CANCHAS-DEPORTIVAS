import { Component, OnInit, computed, inject, input } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { tablaPaginada } from '../../../shared/controles-tabla/tabla-paginada';

import { ControlesTabla } from '../../../shared/controles-tabla/controles-tabla';

export interface FilaAdmin {
  clave: number | string;
  nombre: string;
  datos: string[];
  filtro: string;
  protegerBorrado?: boolean;
}

@Component({ selector: 'app-tabla-admin', standalone: true, imports: [RouterLink, ControlesTabla], templateUrl: './tabla-admin.html', styleUrl: './tabla-admin.css' })
export class TablaAdmin implements OnInit {
  readonly etiquetaFiltro = input.required<string>();
  readonly columnas = input.required<string[]>();
  readonly filas = input.required<FilaAdmin[]>();
  readonly base = input.required<string>();
  private readonly ruta = inject(ActivatedRoute);
  private readonly router = inject(Router);
  protected readonly tabla = tablaPaginada(() => this.filas(), f => f.filtro, 'exacto');
  protected readonly opciones = computed(() => {
    const valores = new Set(this.filas().map(fila => fila.filtro));
    if (this.tabla.filtro()) valores.add(this.tabla.filtro());
    return [...valores].sort((a, b) => a.localeCompare(b, 'es', { numeric: true }));
  });

  ngOnInit() {
    const params = this.ruta.snapshot.queryParamMap;
    this.tabla.buscar(params.get('filtro') ?? '');
    this.tabla.irA(Number(params.get('pagina')));
  }
  protected filtrar(texto: string) {
    this.tabla.buscar(texto);
    this.guardarConsulta();
  }
  protected mover(paso: number) {
    this.tabla.mover(paso);
    this.guardarConsulta();
  }
  private guardarConsulta() {
    void this.router.navigate([], { relativeTo: this.ruta, replaceUrl: true, queryParams: {
      filtro: this.tabla.filtro() || null, pagina: this.tabla.pagina() > 1 ? this.tabla.pagina() : null,
    } });
  }
}
