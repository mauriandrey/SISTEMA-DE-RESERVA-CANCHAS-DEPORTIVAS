import { environment } from '../../environments/environment';

// Los servicios construyen sus URL con la base absoluta del entorno.
export function rutaApi(url: string): string | null {
  if (!URL.canParse(url)) return null;
  const destino = new URL(url);
  const base = new URL(environment.apiUrl);
  const prefijo = base.pathname.replace(/\/$/, '') + '/';
  return destino.origin === base.origin && destino.pathname.startsWith(prefijo)
    ? destino.pathname.slice(prefijo.length)
    : null;
}
