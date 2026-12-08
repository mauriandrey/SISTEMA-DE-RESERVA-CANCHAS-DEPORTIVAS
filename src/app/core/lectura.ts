import { toSignal } from '@angular/core/rxjs-interop';
import { Observable, Subject, catchError, defer, map, merge, of, startWith, switchMap } from 'rxjs';
import { ErrorApi } from './error-api';

export type Lectura<T> = { estado: 'cargando' } | { estado: 'listo'; datos: T } | { estado: 'error'; mensaje: string };

export function mensajeApi(error: unknown): string {
  if (!(error instanceof ErrorApi)) return 'No se pudo completar la solicitud.';
  return [error.message, ...Object.values(error.respuesta?.detalles ?? {})].join(' ');
}

export function leer<T>(cargar: () => Observable<T>, cambios: Observable<unknown> = of(null)) {
  const reintentos = new Subject<void>();
  const cargando: Lectura<T> = { estado: 'cargando' };
  const estado = toSignal(merge(reintentos, cambios).pipe(switchMap(() => defer(cargar).pipe(
    map((datos): Lectura<T> => ({ estado: 'listo', datos })),
    catchError(error => of<Lectura<T>>({ estado: 'error', mensaje: mensajeApi(error) })),
    startWith(cargando),
  ))), { initialValue: cargando });
  return { estado, actualizar: () => reintentos.next() };
}
