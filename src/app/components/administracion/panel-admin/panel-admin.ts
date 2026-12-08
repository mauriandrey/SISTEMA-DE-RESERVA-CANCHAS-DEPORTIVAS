import { NgTemplateOutlet } from '@angular/common';
import { Component, ElementRef, viewChild } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-panel-admin',
  standalone: true,
  imports: [NgTemplateOutlet, RouterLink, RouterLinkActive],
  host: { '(window:resize)': 'adaptarMenu()' },
  styleUrl: './panel-admin.css',
  templateUrl: './panel-admin.html',
})
export class PanelAdmin {
  private readonly panel = viewChild.required<ElementRef<HTMLDialogElement>>('panel');

  protected adaptarMenu(): void {
    const dialogo = this.panel().nativeElement;
    if (dialogo.open && window.matchMedia('(min-width: 921px)').matches) dialogo.close();
  }

  protected readonly entidades = [
    { ruta: '/admin/reservas', nombre: 'Reservas' },
    { ruta: '/admin/canchas', nombre: 'Canchas' },
    { ruta: '/admin/horarios', nombre: 'Horarios de atención' },
    { ruta: '/admin/utileria', nombre: 'Utilería' },
    { ruta: '/admin/clientes', nombre: 'Clientes' },
    { ruta: '/admin/usuarios', nombre: 'Usuarios' },
  ];
}
