import { computed, signal } from '@angular/core';

export function tablaPaginada<T>(filas: () => T[], descripcion: (fila: T) => string, modo: 'texto' | 'exacto' = 'texto') {
  const filtro = signal('');
  const solicitada = signal(1);
  const normalizar = (texto: string) => texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
  const resultados = computed(() => {
    if (modo === 'exacto') return filtro() ? filas().filter(fila => descripcion(fila) === filtro()) : filas();
    const busqueda = normalizar(filtro());
    return busqueda ? filas().filter(fila => normalizar(descripcion(fila)).includes(busqueda)) : filas();
  });
  const porPagina = 10;
  const paginas = computed(() => Math.max(1, Math.ceil(resultados().length / porPagina)));
  const pagina = computed(() => Math.min(solicitada(), paginas()));
  const visibles = computed(() => resultados().slice((pagina() - 1) * porPagina, pagina() * porPagina));

  return {
    filtro, pagina, paginas, visibles,
    buscar(texto: string) { filtro.set(texto); solicitada.set(1); },
    irA(numero: number) { solicitada.set(Number.isSafeInteger(numero) && numero > 0 ? numero : 1); },
    mover(paso: number) { solicitada.set(Math.min(paginas(), Math.max(1, pagina() + paso))); },
  };
}
