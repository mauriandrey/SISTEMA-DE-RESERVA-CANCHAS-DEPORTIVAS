import { Component, inject } from '@angular/core';
import { UtileriaService } from '../../../services/utileria-service';
import { map } from 'rxjs';
import { leer } from '../../../core/lectura';
import { tiposImplemento } from '../../administracion/presentacion-instalaciones';
import { navegacionAdmin } from '../../administracion/accion-admin';
@Component({ selector: 'app-listar-utileria', standalone: false, templateUrl: './listar-utileria.html' })
export class ListarUtileria {
  private readonly servicio = inject(UtileriaService);
  protected readonly navegacion = navegacionAdmin();
  protected readonly consulta = leer(() => this.servicio.listarAdmin().pipe(
    map(registros => registros.map(registro => ({
      clave: registro.id, nombre: registro.nombre,
      filtro: tiposImplemento[registro.tipo],
      datos: [tiposImplemento[registro.tipo], String(registro.existencias), registro.activa ? 'Activo' : 'Inactivo'],
    }))),
  ));
}
