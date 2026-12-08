import { Component, inject } from '@angular/core';
import { SesionService } from '../../../services/sesion-service';

@Component({
  selector: 'app-mi-cuenta', standalone: false,
  templateUrl: './mi-cuenta.html', styleUrl: './mi-cuenta.css',
})
export class MiCuenta {
  protected readonly sesion = inject(SesionService);
}
