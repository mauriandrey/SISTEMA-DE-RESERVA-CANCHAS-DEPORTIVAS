import { Component, CUSTOM_ELEMENTS_SCHEMA, input, output } from '@angular/core';
import { Bloque } from '../../models/cancha';
import { ScBloqueHorario } from '../web-components/sc-bloque-horario';

@Component({
  selector: 'app-bloque-horario', standalone: true, schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './bloque-horario.html',
})
export class BloqueHorario {
  readonly bloque = input.required<Bloque>();
  readonly activo = input(false);
  readonly elegible = input(true);
  readonly elegido = output<Bloque>();

  constructor() {
    if (!customElements.get('sc-bloque-horario')) customElements.define('sc-bloque-horario', ScBloqueHorario);
  }
}
