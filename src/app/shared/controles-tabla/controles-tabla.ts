import { Component, input, output } from '@angular/core';

@Component({ selector: 'app-controles-tabla', standalone: true, templateUrl: './controles-tabla.html', styleUrl: './controles-tabla.css' })
export class ControlesTabla {
  readonly etiqueta = input.required<string>();
  readonly opciones = input<string[] | null>(null);
  readonly texto = input.required<string>();
  readonly pagina = input.required<number>();
  readonly paginas = input.required<number>();
  readonly filtrar = output<string>();
  readonly mover = output<number>();
}
