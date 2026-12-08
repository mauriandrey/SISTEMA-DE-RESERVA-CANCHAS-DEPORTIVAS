import { Component, inject, signal } from '@angular/core';
import { CanchaService } from '../../../services/cancha-service';
import { leerPorId } from '../../administracion/registro-admin';
import { accionAdmin, navegacionAdmin } from '../../administracion/accion-admin';
import { CanchaResponse } from '../../../models/cancha';
import { Disciplina } from '../../../models/disciplina';
import { DisciplinaService } from '../../../services/disciplina-service';
import { tiposCancha, superficieTexto } from '../../administracion/presentacion-instalaciones';
@Component({ selector: 'app-detalles-cancha', standalone: false, templateUrl: './detalles-cancha.html' })
export class DetallesCancha {
  private readonly servicio = inject(CanchaService);
  protected readonly consulta = leerPorId(clave => this.servicio.obtenerAdmin(clave));
  protected readonly navegacion = navegacionAdmin();
  protected readonly guia = inject(DisciplinaService);
  protected readonly accion = accionAdmin();
  protected readonly aviso = signal('');
  protected readonly elegida = signal<Disciplina | null>(null);
  protected readonly esElegida = (disciplina: Disciplina) => disciplina === this.elegida();
  protected readonly tipos = tiposCancha;
  protected readonly superficieTexto = superficieTexto;
  protected cambiarEstado(registro: CanchaResponse) {
    this.aviso.set('');
    this.accion.enviar(this.servicio.cambiarEstado(registro.id, { activa: !registro.activa }), () => {
      this.aviso.set('Se actualizó el estado de la cancha.');
      this.consulta.actualizar();
    });
  }
}
