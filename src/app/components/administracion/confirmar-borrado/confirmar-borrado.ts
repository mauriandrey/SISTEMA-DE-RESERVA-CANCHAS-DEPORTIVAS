import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({ selector: 'app-confirmar-borrado', standalone: true, imports: [RouterLink], templateUrl: './confirmar-borrado.html' })
export class ConfirmarBorrado {
  readonly nombre = input.required<string>();
  readonly consecuencia = input.required<string>();
  readonly volver = input.required<(string | number)[]>();
  readonly bloqueado = input(false);
  readonly confirmar = output<void>();
}
