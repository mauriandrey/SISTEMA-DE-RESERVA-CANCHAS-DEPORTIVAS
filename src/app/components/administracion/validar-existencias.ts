import { ValidatorFn, Validators } from '@angular/forms';

export const validarExistencias: ValidatorFn[] = [
  Validators.required, Validators.min(0), Validators.max(2147483647),
  control => control.value == null || Number.isInteger(control.value) ? null : { entero: true },
];
