/**
 * Baut einen internen Link unter Berücksichtigung des `base`-Pfads
 * (GitHub Pages ohne eigene Domain liegt unter /website-olpe/).
 * Immer diese Funktion für interne Links und Assets aus /public verwenden.
 */
export function url(path = '/'): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${base}${clean}` || '/';
}
