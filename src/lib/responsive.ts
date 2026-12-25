// srcset for a public image, from the copies made by scripts/images/responsive.mjs.
// Returns {} when there are none, so the plain src keeps working.
import fs from 'node:fs';
import path from 'node:path';

export function srcset(src?: string, sizes = '100vw'): { srcset?: string; sizes?: string } {
  if (!src || !src.startsWith('/')) return {};
  const base = '/r' + src.replace(/\.\w+$/, '');
  const found = [480, 800, 1200].filter((w) => fs.existsSync(path.join(process.cwd(), 'public', `${base}-${w}.webp`)));
  return found.length ? { srcset: found.map((w) => `${base}-${w}.webp ${w}w`).join(', '), sizes } : {};
}
export const FIG = '(max-width: 960px) min(92vw, 560px), 560px';
