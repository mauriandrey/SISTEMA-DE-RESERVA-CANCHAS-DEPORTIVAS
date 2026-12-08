import { Component, inject, effect, signal } from '@angular/core';
import { UtileriaService } from '../../../services/utileria-service';
import { leerPorId } from '../../administracion/registro-admin';
import { accionAdmin, navegacionAdmin } from '../../administracion/accion-admin';
import { UtileriaResponse } from '../../../models/utileria';
import { Disciplina } from '../../../models/disciplina';
import { DisciplinaService } from '../../../services/disciplina-service';
import { tiposImplemento } from '../../administracion/presentacion-instalaciones';
import { FormControl } from '@angular/forms';
import { mensajeCampo } from '../../../core/validacion-acceso';
import { validarExistencias } from '../../administracion/validar-existencias';
@Component({ selector: 'app-detalles-utileria', standalone: false, templateUrl: './detalles-utileria.html' })
export class DetallesUtileria {
  private readonly servicio = inject(UtileriaService);
  protected readonly consulta = leerPorId(clave => this.servicio.obtenerAdmin(clave));
  protected readonly navegacion = navegacionAdmin();
  protected readonly guia = inject(DisciplinaService);
  protected readonly accion = accionAdmin();
  protected readonly aviso = signal('');
  protected readonly elegida = signal<Disciplina | null>(null);
  protected readonly esElegida = (disciplina: Disciplina) => disciplina === this.elegida();
  protected readonly tipos = tiposImplemento;
  protected readonly cantidad = new FormControl<number | null>(null, validarExistencias);
  protected readonly mensaje = mensajeCampo;
  constructor() {
    effect(() => {
      const lectura = this.consulta.estado();
      if (lectura.estado === 'listo') this.cantidad.reset(lectura.datos.existencias);
    });
  }
  protected guardarExistencias(registro: UtileriaResponse) {
    this.aviso.set('');
    this.cantidad.markAsTouched();
    if (this.cantidad.invalid || this.cantidad.value === null) return;
    this.accion.enviar(this.servicio.cambiarExistencias(registro.id, { existencias: this.cantidad.value }), () => {
      this.aviso.set('Se actualizaron las existencias físicas.');
      this.consulta.actualizar();
    });
  }
}
