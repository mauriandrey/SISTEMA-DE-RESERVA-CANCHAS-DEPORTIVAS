import { Component, DestroyRef, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { firstValueFrom, of, switchMap } from 'rxjs';
import { ErrorApi } from '../../../core/error-api';
import { leer, mensajeApi } from '../../../core/lectura';
import { fechaLocal, hora } from '../../../core/presentacion-reserva';
import { ReservaUtileriaRequest } from '../../../models/reserva-utileria';
import { ImplementoDisponible } from '../../../models/utileria';
import { CanchaService } from '../../../services/cancha-service';
import { DisciplinaService } from '../../../services/disciplina-service';
import { ReservaService } from '../../../services/reserva-service';
import { SeleccionReserva } from '../../../services/seleccion-reserva';
import { SesionService } from '../../../services/sesion-service';
import { UtileriaService } from '../../../services/utileria-service';

@Component({ selector: 'app-nueva-reserva', standalone: false, templateUrl: './nueva-reserva.html' })
export class NuevaReserva {
  protected readonly borrador = inject(SeleccionReserva);
  protected readonly seleccion = this.borrador.bloque();
  protected readonly guia = inject(DisciplinaService);
  private readonly canchas = inject(CanchaService);
  private readonly utileria = inject(UtileriaService);
  private readonly reservas = inject(ReservaService);
  private readonly sesion = inject(SesionService);
  private readonly router = inject(Router);
  private readonly vida = inject(DestroyRef);
  protected readonly fechaLocal = fechaLocal;
  protected readonly hora = hora;
  protected readonly cantidades = signal<Record<number, string>>({});
  protected readonly revision = signal(false);
  protected readonly error = signal('');
  protected readonly consulta = leer(() => {
    const s = this.seleccion;
    if (!s) return of(null);
    return this.canchas.disponibilidad(s.consulta).pipe(switchMap(r => {
      const libre = r.canchas.find(c => c.cancha.id === s.cancha.id)?.horarios.some(b =>
        b.inicio === s.bloque.inicio && b.fin === s.bloque.fin);
      return libre ? this.utileria.disponibilidad({ ...s.consulta, horaInicio: s.bloque.inicio }) : of(null);
    }));
  });

  protected cambiarCantidad(id: number, entrada: HTMLInputElement): void {
    this.cantidades.update(c => ({ ...c, [id]: entrada.validity.badInput ? '-' : entrada.value }));
    this.error.set('');
  }

  protected seleccionados(filas: ImplementoDisponible[]): ImplementoDisponible[] {
    return filas.filter(f => Number(this.cantidades()[f.implemento.id]) > 0);
  }

  protected revisar(filas: ImplementoDisponible[]): void {
    for (const f of filas) {
      const cantidad = Number(this.cantidades()[f.implemento.id] || 0);
      if (!Number.isSafeInteger(cantidad) || cantidad < 0 || cantidad > f.disponibles) {
        this.error.set('Revisa la cantidad de ' + f.implemento.nombre + '. Debe ser un entero entre 0 y ' + f.disponibles + '.');
        return;
      }
    }
    this.error.set('');
    this.revision.set(true);
  }

  protected async confirmar(): Promise<void> {
    const s = this.seleccion;
    const inventario = this.consulta.estado();
    if (!s || !this.revision() || inventario.estado !== 'listo' || !inventario.datos || this.borrador.envio() !== 'libre') return;
    const cuenta = this.sesion.actual();
    const utileria: ReservaUtileriaRequest[] = this.seleccionados(inventario.datos.implementos).map(f => ({
      utileriaId: f.implemento.id, cantidad: Number(this.cantidades()[f.implemento.id]),
    }));
    this.borrador.envio.set('enviando');
    try {
      const r = await firstValueFrom(this.reservas.crear({ ...s.consulta, canchaId: s.cancha.id, horaInicio: s.bloque.inicio, utileria }));
      if (this.sesion.actual() !== cuenta) return;
      if (!r.body?.id) { this.borrador.envio.set('incierto'); return; }
      this.borrador.envio.set('libre');
      if (this.borrador.bloque() === s) this.borrador.bloque.set(null);
      if (!this.vida.destroyed) await this.router.navigate(['/mis-reservas', r.body.id], { replaceUrl: true, info: 'reserva-creada' });
    } catch (e) {
      if (this.sesion.actual() !== cuenta) return;
      this.error.set(mensajeApi(e));
      const incierto = !(e instanceof ErrorApi) || e.estado === 0 || e.estado >= 500 || e.estado < 400;
      this.borrador.envio.set(incierto ? 'incierto' : 'libre');
      if (!this.vida.destroyed && !incierto) {
        this.revision.set(false);
        this.cantidades.set({});
        this.consulta.actualizar();
      }
    }
  }
}
