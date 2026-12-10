import { DOCUMENT } from '@angular/common';
import { computed, effect, inject, Injectable, signal } from '@angular/core';
import { LanguageItem } from '../models/cms.models';

export const LANGUAGE_CATALOG: readonly LanguageItem[] = [
  { code: 'pt', name: 'Português de Angola', nativeName: 'Português', order: 1 },
  { code: 'es', name: 'Español', nativeName: 'Español', order: 2 },
  { code: 'en', name: 'English', nativeName: 'English', order: 3 },
  { code: 'umb', name: 'Umbundu', nativeName: 'Umbundu', order: 4 },
];

const LANGUAGE_STORAGE_KEY = 'ljct-language';

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private readonly document = inject(DOCUMENT);
  private readonly languageItems = signal<LanguageItem[]>([...LANGUAGE_CATALOG]);
  readonly current = signal(this.initialLanguage());
  readonly items = this.languageItems.asReadonly();
  readonly locale = computed(() => (this.current() === 'pt' ? 'pt-AO' : this.current()));

  constructor() {
    effect(() => {
      const current = this.current();
      this.document.documentElement.lang = current === 'pt' ? 'pt-AO' : current;
      if (typeof localStorage !== 'undefined') localStorage.setItem(LANGUAGE_STORAGE_KEY, current);
    });
  }

  setAvailable(items: LanguageItem[]): void {
    const normalised = [...items].sort((first, second) => first.order - second.order);
    if (normalised.length) this.languageItems.set(normalised);
    if (!normalised.some((item) => item.code === this.current())) this.current.set('pt');
  }

  select(code: string): void {
    if (this.languageItems().some((item) => item.code === code)) this.current.set(code);
  }

  private initialLanguage(): string {
    if (typeof localStorage !== 'undefined') {
      const stored = localStorage.getItem(LANGUAGE_STORAGE_KEY);
      if (stored && LANGUAGE_CATALOG.some((item) => item.code === stored)) return stored;
    }

    const browserLanguage = typeof navigator === 'undefined' ? '' : navigator.language.toLowerCase();
    const baseLanguage = browserLanguage.split('-')[0];
    return LANGUAGE_CATALOG.some((item) => item.code === baseLanguage) ? baseLanguage : 'pt';
  }
}
