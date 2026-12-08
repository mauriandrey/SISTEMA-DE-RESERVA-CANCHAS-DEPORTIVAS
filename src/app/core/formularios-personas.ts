import { NonNullableFormBuilder, ValidatorFn, Validators } from '@angular/forms';
import { cedulaEcuatoriana, claveNueva, correo, limitePassword, obligatorio } from './validacion-acceso';

export function controlesPerfil(fb: NonNullableFormBuilder, altaCuenta: boolean) {
  const telefono = Validators.pattern(altaCuenta ? /^[0-9]{10}$/ : /^[0-9]{7,10}$/);
  return {
    nombres: fb.control('', [obligatorio, Validators.maxLength(100)]),
    apellidos: fb.control('', [obligatorio, Validators.maxLength(100)]),
    cedula: fb.control('', [obligatorio, cedulaEcuatoriana]),
    telefono: fb.control('', altaCuenta ? [obligatorio, telefono] : [telefono]),
    email: fb.control('', [obligatorio, correo, Validators.maxLength(100)]),
  };
}

export const validarUsername = [obligatorio, Validators.pattern(/^[A-Za-z0-9._-]{3,50}$/)];
const validarClave = [obligatorio, Validators.minLength(12), limitePassword, claveNueva];
const comprobarClave = Validators.compose(validarClave)!;
export const claveOpcional: ValidatorFn = control =>
  control.value === '' ? null : comprobarClave(control);
export const confirmarClave: ValidatorFn = grupo =>
  grupo.get('password')?.value === grupo.get('confirmacion')?.value ? null : { diferentes: true };

export function controlesAcceso(fb: NonNullableFormBuilder) {
  return {
    username: fb.control('', validarUsername),
    password: fb.control('', validarClave),
    confirmacion: fb.control('', obligatorio),
  };
}
