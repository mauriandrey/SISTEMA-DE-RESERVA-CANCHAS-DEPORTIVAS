import { Component, input } from '@angular/core';
import { controlesPerfil } from '../../../core/formularios-personas';
import { mensajeCampo } from '../../../core/validacion-acceso';

@Component({
  selector: 'app-campos-cliente', standalone: false,
  templateUrl: './campos-cliente.html', styleUrl: './campos-cliente.css',
})
export class CamposCliente {
  readonly controles = input.required<ReturnType<typeof controlesPerfil>>();
  readonly telefonoObligatorio = input(false);
  readonly altaCuenta = input(false);
  protected readonly mensajeCampo = mensajeCampo;
}
