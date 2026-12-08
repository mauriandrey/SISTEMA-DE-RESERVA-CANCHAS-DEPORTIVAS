import { Component, inject } from '@angular/core';
import { CanchaService } from '../../../services/cancha-service';
import { map } from 'rxjs';
import { leer } from '../../../core/lectura';
import { tiposCancha, superficieTexto } from '../../administracion/presentacion-instalaciones';
import { navegacionAdmin } from '../../administracion/accion-admin';
@Component({ selector: 'app-listar-cancha', standalone: false, templateUrl: './listar-cancha.html' })
export class ListarCancha {
  private readonly servicio = inject(CanchaService);
  protected readonly navegacion = navegacionAdmin();
  protected readonly consulta = leer(() => this.servicio.listarAdmin().pipe(
    map(registros => registros.map(registro => ({
      clave: registro.id, nombre: registro.nombre,
      filtro: tiposCancha[registro.tipo],
      datos: [tiposCancha[registro.tipo], superficieTexto(registro.superficie), registro.activa ? 'Activa' : 'Inactiva'],
    }))),
  ));
}
