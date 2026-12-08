// Prefixes site paths with the base path, so the site also works at a sub-folder
// address such as alittle116.github.io/adamlittle.studio before the domain is connected.
const base = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');
export function url(path: string): string {
  if (!path || !path.startsWith('/') || path.startsWith('//')) return path;
  return base + path;
}
