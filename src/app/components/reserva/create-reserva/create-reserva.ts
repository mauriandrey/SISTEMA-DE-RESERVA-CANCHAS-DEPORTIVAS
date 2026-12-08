import { Component } from '@angular/core';
import { cargarFormularioReserva } from '../datos-reserva-admin';

@Component({
  selector: 'app-create-reserva', standalone: false, templateUrl: './create-reserva.html',
  styleUrl: './create-reserva.css',
})
export class CreateReserva {
  protected readonly consulta = cargarFormularioReserva(false);
}
