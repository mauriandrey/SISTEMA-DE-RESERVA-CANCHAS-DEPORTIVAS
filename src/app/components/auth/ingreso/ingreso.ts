import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { finalize } from 'rxjs';
import { ErrorApi } from '../../../core/error-api';
import { aplicarError, limitePassword, mensajeCampo, obligatorio } from '../../../core/validacion-acceso';
import { LoginService } from '../../../services/login-service';
import { SesionService } from '../../../services/sesion-service';

@Component({
  selector: 'app-ingreso', standalone: false,
  templateUrl: './ingreso.html', styleUrls: ['../acceso.css', './ingreso.css'],
})
export class Ingreso {
  private readonly router = inject(Router);
  private readonly ruta = inject(ActivatedRoute);
  private readonly login = inject(LoginService);
  private readonly sesion = inject(SesionService);
  private readonly destruir = inject(DestroyRef);
  protected readonly volver = this.ruta.snapshot.queryParamMap.get('volver');
  protected readonly registroCompleto = this.router.currentNavigation()?.extras.info === 'registro-completo';
  protected readonly expirada = this.ruta.snapshot.queryParamMap.get('motivo') === 'sesion-expirada';
  protected readonly formulario = inject(FormBuilder).nonNullable.group({
    username: ['', [obligatorio, Validators.maxLength(50)]],
    password: ['', [obligatorio, limitePassword]],
  });
  protected readonly mensajeCampo = mensajeCampo;
  protected readonly enviando = signal(false);
  protected readonly error = signal('');

  protected ingresar(elemento: HTMLFormElement): void {
    if (this.enviando()) return;
    this.error.set('');
    this.formulario.markAllAsTouched();
    if (this.formulario.invalid) {
      elemento.querySelector<HTMLInputElement>('input.ng-invalid')?.focus();
      return;
    }
    this.enviando.set(true);
    this.login.iniciarSesion(this.formulario.getRawValue()).pipe(
      takeUntilDestroyed(this.destruir), finalize(() => this.enviando.set(false)),
    ).subscribe({
      next: () => {
        const privadas = ['/mi-cuenta', '/admin', '/mis-reservas', '/reservas/nueva', '/horarios', '/utileria'];
        const ficha = /^\/(?:mis-reservas\/[1-9]\d*|utileria\/[1-9]\d*|horarios\/(?:MONDAY|TUESDAY|WEDNESDAY|THURSDAY|FRIDAY|SATURDAY|SUNDAY))$/;
        const admin = /^\/admin\/(?:canchas|horarios|utileria|clientes|usuarios)(?:\/(?:crear|(?:[1-9]\d*|MONDAY|TUESDAY|WEDNESDAY|THURSDAY|FRIDAY|SATURDAY|SUNDAY)(?:\/(?:editar|eliminar))?))?$/;
        const reservasAdmin = /^\/admin\/reservas(?:\/(?:crear|[1-9]\d*(?:\/(?:editar|eliminar|utileria(?:\/(?:crear|[1-9]\d*(?:\/(?:editar|eliminar))?))?))?))?$/;
        const ruta = this.volver?.split('?')[0] ?? '';
        const rutaAdmin = admin.test(ruta) || reservasAdmin.test(ruta);
        const retorno = this.volver && (privadas.includes(this.volver) || ficha.test(this.volver) || rutaAdmin) ? this.volver : this.sesion.destino();
        void this.router.navigateByUrl(retorno, { replaceUrl: true });
      },
      error: (e: unknown) => this.error.set(e instanceof ErrorApi && e.estado === 0
        ? 'No se pudo iniciar sesión. Comprueba la conexión y vuelve a intentarlo.'
        : aplicarError(this.formulario, e, 'No se pudo abrir la sesión. Vuelve a iniciar sesión.')),
    });
  }
}
