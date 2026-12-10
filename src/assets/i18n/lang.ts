import { TranslateService } from '@ngx-translate/core';

export type LangKey = 'pt' | 'es' | 'umb' | 'en';

const SUPPORTED: LangKey[] = ['pt', 'es', 'umb', 'en'];

export function toDocumentLang(code: string): string {
  return code === 'pt' ? 'pt-AO' : code;
}

export function getBrowserLang(translate: TranslateService): LangKey {
  const locale = (translate.getBrowserCultureLang() || '').toLowerCase();
  const exact = SUPPORTED.find((supported) => supported.toLowerCase() === locale);
  if (exact) return exact;

  const base = (translate.getBrowserLang() || '').toLowerCase();
  const baseMatch = SUPPORTED.find((supported) => supported.toLowerCase() === base);
  if (baseMatch) return baseMatch;

  return 'pt';
}
