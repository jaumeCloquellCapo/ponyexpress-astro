import type { Lang } from './i18n';

const paths = {
  home: '',
  birthday: 'birthday',
  communion: 'communion',
  events: 'events',
  rides: 'pony-rides',
  gallery: 'gallery',
  contact: 'contact',
  legal: 'legal',
  privacy: 'privacy',
} as const;

export type Page = keyof typeof paths;

/** Ruta interna con barra final, la forma que sirve el hosting y que usa el sitemap. */
export function route(lang: Lang, page: Page): string {
  const base = lang === 'en' ? '/en/' : '/';
  return paths[page] ? `${base}${paths[page]}/` : base;
}
