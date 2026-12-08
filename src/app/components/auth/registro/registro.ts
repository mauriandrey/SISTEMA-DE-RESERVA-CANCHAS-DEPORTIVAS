import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { finalize } from 'rxjs';
import { aplicarError, mensajeCampo } from '../../../core/validacion-acceso';
import { controlesAcceso, controlesPerfil, confirmarClave } from '../../../core/formularios-personas';
import { UsuarioService } from '../../../services/usuario-service';

@Component({
  selector: 'app-registro', standalone: false,
  templateUrl: './registro.html', styleUrls: ['../acceso.css', './registro.css'],
})
export class Registro {
  private readonly usuarios = inject(UsuarioService);
  private readonly router = inject(Router);
  private readonly destruir = inject(DestroyRef);
  protected readonly volver = inject(ActivatedRoute).snapshot.queryParamMap.get('volver');
  private readonly fb = inject(FormBuilder).nonNullable;
  protected readonly formulario = this.fb.group({
    ...controlesPerfil(this.fb, true), ...controlesAcceso(this.fb),
  }, { validators: confirmarClave });
  protected readonly c = this.formulario.controls;
  protected readonly mensajeCampo = mensajeCampo;
  protected readonly enviando = signal(false);
  protected readonly error = signal('');

  protected registrar(elemento: HTMLFormElement): void {
    if (this.enviando()) return;
    this.error.set('');
    this.formulario.markAllAsTouched();
    if (this.formulario.invalid) {
      (elemento.querySelector<HTMLInputElement>('input.ng-invalid') ?? elemento.querySelector<HTMLInputElement>('#confirmacion'))?.focus();
      return;
    }
    const { confirmacion, ...datos } = this.formulario.getRawValue();
    this.enviando.set(true);
    this.usuarios.registrar(datos).pipe(
      takeUntilDestroyed(this.destruir), finalize(() => this.enviando.set(false)),
    ).subscribe({
      next: () => {
        this.formulario.reset();
        void this.router.navigate(['/login'], {
          replaceUrl: true, info: 'registro-completo', queryParams: { volver: this.volver },
        });
      },
      error: (e: unknown) => this.error.set(aplicarError(this.formulario, e, 'No se pudo crear la cuenta.')),
    });
  }
}
