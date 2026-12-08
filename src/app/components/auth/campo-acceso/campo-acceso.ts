import { Component, input, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-campo-acceso', standalone: true, imports: [ReactiveFormsModule],
  templateUrl: './campo-acceso.html', styleUrl: './campo-acceso.css',
})
export class CampoAcceso {
  readonly control = input.required<FormControl<string>>();
  readonly nombre = input.required<string>();
  readonly etiqueta = input.required<string>();
  readonly autocompletar = input.required<string>();
  readonly requerido = input(true);
  readonly tipo = input('text');
  readonly numerico = input(false);
  readonly ayuda = input('');
  readonly ayudaEnEntrada = input(false);
  readonly error = input('');
  protected readonly visible = signal(false);
}
