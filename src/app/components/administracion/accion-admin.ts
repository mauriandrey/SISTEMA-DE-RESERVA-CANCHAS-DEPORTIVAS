import { DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable, finalize } from 'rxjs';
import { ErrorApi } from '../../core/error-api';
import { mensajeApi } from '../../core/lectura';
import { aplicarError } from '../../core/validacion-acceso';

export function accionAdmin() {
  const destruir = inject(DestroyRef);
  const ocupada = signal(false);
  const incierta = signal(false);
  const mensaje = signal('');
  function enviar<T>(peticion: Observable<T>, exito: (respuesta: T) => void, formulario?: FormGroup) {
    if (ocupada() || incierta()) return;
    ocupada.set(true);
    mensaje.set('');
    peticion.pipe(takeUntilDestroyed(destruir), finalize(() => ocupada.set(false))).subscribe({
      next: exito,
      error: (e: unknown) => {
        if (formulario) aplicarError(formulario, e, '');
        incierta.set(!(e instanceof ErrorApi) || e.estado === 0 || e.estado >= 500 || e.estado < 300);
        mensaje.set(mensajeApi(e) + (incierta() ? ' Vuelve al listado para verificar el resultado.' : ''));
      },
    });
  }
  return { ocupada, incierta, mensaje, enviar };
}

export function navegacionAdmin() {
  const router = inject(Router);
  const ruta = inject(ActivatedRoute);
  const aviso = router.currentNavigation()?.extras.info;
  return {
    aviso: typeof aviso === 'string' ? aviso : '',
    volver(enlace: (string | number)[], mensaje: string) {
      void router.navigate(enlace, { queryParams: ruta.snapshot.queryParams, info: mensaje });
    },
  };
}
