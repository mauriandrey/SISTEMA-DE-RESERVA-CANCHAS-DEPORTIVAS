import { SeleccionReserva } from '../../services/seleccion-reserva';
import { SesionService } from '../../services/sesion-service';
import { Component, ElementRef, inject, signal, viewChild } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';

@Component({
  selector: 'app-site-layout', standalone: false,
  templateUrl: './site-layout.html', styleUrl: './site-layout.css',
})
export class SiteLayout {
  private readonly seleccion = inject(SeleccionReserva);
  protected readonly sesion = inject(SesionService);
  private readonly router = inject(Router);
  protected readonly menuAbierto = signal(false);
  private readonly botonMenu = viewChild<ElementRef<HTMLButtonElement>>('botonMenu');
  private readonly contenido = viewChild<ElementRef<HTMLElement>>('contenido');

  constructor() {
    let navegacionInicial = true;
    this.router.events.pipe(filter(evento => evento instanceof NavigationEnd), takeUntilDestroyed()).subscribe(() => {
      this.menuAbierto.set(false);
      if (!navegacionInicial) this.contenido()?.nativeElement.focus({ preventScroll: true });
      navegacionInicial = false;
    });
  }

  protected salir(): void {
    this.seleccion.bloque.set(null);
    this.sesion.cerrar();
    void this.router.navigateByUrl('/', { replaceUrl: true });
  }

  protected cerrarMenu(): void {
    if (this.menuAbierto()) {
      this.menuAbierto.set(false);
      this.botonMenu()?.nativeElement.focus();
    }
  }
}
