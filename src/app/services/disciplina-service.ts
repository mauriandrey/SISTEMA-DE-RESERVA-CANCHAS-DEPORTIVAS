import { Disciplina } from '../models/disciplina';
import { Injectable } from '@angular/core';
import { DisciplinaReferencia } from '../models/disciplina-referencia';

function referencia(clave: string, nombre: string, superficie: string, descripcionImagen: string): DisciplinaReferencia {
  return { clave, nombre, superficie, descripcionImagen, imagen: 'assets/imagenes/' + clave + '/cancha-referencia-v1.webp' };
}

@Injectable({ providedIn: 'root' })
export class DisciplinaService {
  readonly disciplinas: readonly DisciplinaReferencia[] = [
    referencia('futbol-11', 'Fútbol 11', 'Césped natural', 'Campo amplio de césped natural con porterías y líneas blancas.'),
    referencia('basquet', 'Básquet', 'Caucho', 'Cancha exterior de caucho con aros y zonas de tiro demarcadas.'),
    referencia('tenis', 'Tenis', 'Cemento', 'Pista de cemento dividida por una red central.'),
    referencia('futbol-6', 'Fútbol 6', 'Césped sintético', 'Cancha de césped sintético con porterías pequeñas y cerramiento.'),
    referencia('voley', 'Vóley', 'Cemento', 'Cancha de cemento con líneas de vóley y red entre dos postes.'),
    referencia('ecuavoley', 'Ecuavóley', 'Cemento', 'Cancha de cemento con red elevada de ecuavóley.'),
  ];

  referencia(codigo: Disciplina): DisciplinaReferencia {
    return this.porClave(codigo.toLowerCase().replace('_', '-'))!;
  }

  nombre(codigo: Disciplina): string {
    return this.referencia(codigo).nombre;
  }

  porClave(clave: string | null): DisciplinaReferencia | undefined {
    return this.disciplinas.find(disciplina => disciplina.clave === clave);
  }
}
