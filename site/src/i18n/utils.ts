import { ui, defaultLang, type Lang } from './ui';

/** Pull the locale out of a URL pathname, e.g. /en/... -> 'en'. */
export function getLangFromUrl(url: URL): Lang {
  const [, seg] = url.pathname.split('/');
  return seg === 'es' || seg === 'en' ? (seg as Lang) : (defaultLang as Lang);
}

/** Return the translation object for a language (falls back to default). */
export function tr(lang: string) {
  return ui[lang] ?? ui[defaultLang];
}

/** Swap the leading locale segment of a path, e.g. /es/work -> /en/work. */
export function switchLangPath(pathname: string, toLang: Lang): string {
  if (/^\/(es|en)(\/|$)/.test(pathname)) {
    return pathname.replace(/^\/(es|en)/, `/${toLang}`);
  }
  return `/${toLang}${pathname}`;
}
