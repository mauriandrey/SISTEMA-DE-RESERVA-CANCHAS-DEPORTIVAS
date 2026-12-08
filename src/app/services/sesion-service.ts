import { Injectable, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { LoginResponse } from '../models/login';
import { Rol } from '../models/rol';

@Injectable({ providedIn: 'root' })
export class SesionService {
  private readonly router = inject(Router);
  private readonly cuenta = signal<LoginResponse | null>(null);
  readonly actual = this.cuenta.asReadonly();
  readonly esAdmin = computed(() => this.actual()?.rol === Rol.ADMIN);
  readonly destino = computed(() => this.esAdmin() ? '/admin/reservas' : '/mis-reservas');
  private vence = 0;
  private temporizador?: ReturnType<typeof setTimeout>;

  iniciar(cuenta: LoginResponse): void {
    // Solo se lee exp para el reloj del navegador. Spring verifica el token y sus permisos.
    const payload = cuenta.token.split('.')[1];
    const { exp } = JSON.parse(atob(payload.replace(/-/g, '+').replace(/_/g, '/')));
    const vence = exp * 1000;
    if (!Object.values(Rol).includes(cuenta.rol) || !Number.isSafeInteger(vence) || vence <= Date.now()) {
      throw new Error('La sesión recibida no es válida.');
    }
    this.cerrar();
    this.vence = vence;
    this.cuenta.set(cuenta);
    this.programarVencimiento();
  }

  vigente(): boolean {
    if (!this.cuenta()) return false;
    if (Date.now() < this.vence) return true;
    this.cerrar();
    return false;
  }

  cerrar(): void {
    clearTimeout(this.temporizador);
    this.cuenta.set(null);
    this.vence = 0;
  }

  private programarVencimiento(): void {
    const restante = this.vence - Date.now();
    if (restante > 0) {
      this.temporizador = setTimeout(() => this.programarVencimiento(), Math.min(restante, 2147483647));
      return;
    }
    this.cerrar();
    void this.router.navigate(['/login'], { replaceUrl: true, queryParams: { motivo: 'sesion-expirada' } });
  }
}
