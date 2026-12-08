import { Component, CUSTOM_ELEMENTS_SCHEMA, input } from '@angular/core';
import { EstadoReserva as Estado } from '../../models/estado-reserva';
import { ScEstadoReserva } from '../web-components/sc-estado-reserva';

@Component({
  selector: 'app-estado-reserva', standalone: true, schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './estado-reserva.html',
})
export class EstadoReserva {
  readonly estado = input.required<Estado>();
  constructor() {
    if (!customElements.get('sc-estado-reserva')) customElements.define('sc-estado-reserva', ScEstadoReserva);
  }
}
