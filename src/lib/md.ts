import { url as toUrl } from './url';
// Tiny inline formatter: escapes HTML, turns [text](url) into links, and *text* into italics (titles of publications).
// Bracketed text without a URL (placeholders like [Caption]) is left as is.
export function esc(s: string = ''): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function inline(s?: string | null): string {
  if (!s) return '';
  return esc(s).replace(/\[([^\[\]]+)\]\(([^)\s]+)\)/g, (_m, text, url) => {
    const href = (u: string) => (u.startsWith('/') ? toUrl(u) : u);
    const external = /^https?:/.test(url);
    const attrs = external ? ' target="_blank" rel="noopener"' : '';
    return `<a href="${href(url)}"${attrs}>${text}</a>`;
  }).replace(/(^|[\s(“])\*([^*\s][^*]*?)\*(?=[\s.,;:!?)”’]|$)/g, '$1<em>$2</em>');
}

export function plain(s?: string | null): string {
  if (!s) return '';
  return s.replace(/\[([^\[\]]+)\]\(([^)\s]+)\)/g, '$1').replace(/\*([^*]+)\*/g, '$1');
}
