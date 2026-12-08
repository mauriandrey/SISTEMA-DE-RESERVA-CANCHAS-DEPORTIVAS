import { AbstractControl, FormGroup, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { ErrorApi } from './error-api';

export const obligatorio: ValidatorFn = control => String(control.value ?? '').trim() ? null : { required: true };

export const cedulaEcuatoriana: ValidatorFn = control => {
  const valor = String(control.value ?? '');
  if (!valor) return null;
  if (!/^[0-9]{10}$/.test(valor)) return { cedula: true };
  const provincia = Number(valor.slice(0, 2));
  const tercero = Number(valor[2]);
  const nacional = provincia >= 1 && provincia <= 24 && tercero <= 5;
  const consular = provincia === 30 && (tercero === 4 || tercero === 5);
  if (!nacional && !consular) return { cedula: true };
  let suma = 0;
  for (let i = 0; i < 9; i++) {
    const producto = Number(valor[i]) * (i % 2 === 0 ? 2 : 1);
    suma += producto > 9 ? producto - 9 : producto;
  }
  return (10 - suma % 10) % 10 === Number(valor[9]) ? null : { cedula: true };
};

export const limitePassword: ValidatorFn = control =>
  new TextEncoder().encode(control.value ?? '').length > 72 ? { bytes: true } : null;

export const claveNueva: ValidatorFn = control =>
  /^\$2[aby]\$\d{2}\$[./A-Za-z0-9]{53}$/.test(control.value ?? '') ? { hash: true } : null;

export const correo: ValidatorFn = control =>
  control.value && (Validators.email(control) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(control.value)) ? { email: true } : null;

export function mensajeCampo(control: AbstractControl, formato = ''): string {
  if (!control.touched || !control.errors) return '';
  const errores: ValidationErrors = control.errors;
  if (errores['servidor']) return errores['servidor'];
  if (errores['required']) return 'Completa este campo.';
  if (errores['cedula']) return 'Ingresa una cédula ecuatoriana válida de 10 dígitos.';
  if (errores['email']) return 'Ingresa un correo electrónico válido.';
  if (errores['bytes']) return 'La contraseña supera los 72 bytes UTF-8. Las tildes y los emojis ocupan más de un byte.';
  if (errores['hash']) return 'Ingresa tu contraseña original.';
  if (errores['minlength']) return 'Usa al menos ' + errores['minlength'].requiredLength + ' caracteres.';
  if (errores['maxlength']) return 'Usa hasta ' + errores['maxlength'].requiredLength + ' caracteres.';
  return formato || 'Revisa el formato de este campo.';
}

export function aplicarError(grupo: FormGroup, error: unknown, alternativa: string): string {
  if (!(error instanceof ErrorApi)) return alternativa;
  for (const [nombre, texto] of Object.entries(error.respuesta?.detalles ?? {})) {
    const control = grupo.get(nombre);
    if (control) {
      control.setErrors({ ...control.errors, servidor: texto });
      control.markAsTouched();
    }
  }
  return error.message;
}
