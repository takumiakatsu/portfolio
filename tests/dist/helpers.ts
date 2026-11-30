import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { parse, type HTMLElement } from 'node-html-parser';

export const DIST = 'dist';
export const BASE = '/portfolio/';

export function allHtmlFiles(dir = DIST): string[] {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) return allHtmlFiles(p);
    return p.endsWith('.html') ? [relative(DIST, p).split(sep).join('/')] : [];
  });
}

/** 'about/' や 'works/nando/' のような base からの相対パスで、そのページの HTML を読む。 */
export function loadPage(path: string): HTMLElement {
  const file = path === '' || path.endsWith('/') ? join(DIST, path, 'index.html') : join(DIST, path);
  return parse(readFileSync(file, 'utf8'));
}

export function pageExists(path: string): boolean {
  return existsSync(join(DIST, path, 'index.html'));
}

/** '/portfolio/x/y/?q#h' を dist 内のファイルに直す。解決できなければ null。 */
export function resolveInternal(url: string): string | null {
  const clean = decodeURI(url.split(/[?#]/)[0]);
  if (!clean.startsWith(BASE)) return null;
  const rest = clean.slice(BASE.length);
  const candidates = rest === '' || rest.endsWith('/') ? [join(DIST, rest, 'index.html')] : [join(DIST, rest), join(DIST, rest, 'index.html')];
  return candidates.find((c) => existsSync(c)) ?? null;
}
