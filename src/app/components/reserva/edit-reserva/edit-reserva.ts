import { Component } from '@angular/core';
import { cargarFormularioReserva } from '../datos-reserva-admin';

@Component({
  selector: 'app-edit-reserva', standalone: false, templateUrl: './edit-reserva.html',
  styleUrl: './edit-reserva.css',
})
export class EditReserva {
  protected readonly consulta = cargarFormularioReserva(true);
}
