import { computed, effect, inject, Injectable, signal, untracked } from '@angular/core';
import { take } from 'rxjs';
import { environment } from '../../../environments/environment';
import { CmsPage, PageState } from '../models/cms.models';
import { normalisePage } from '../utils/content.utils';
import { CmsApiService } from './cms-api.service';
import { LanguageService } from './language.service';

const EMPTY_STATE: PageState = { page: null, status: 'idle', error: null, loadedAt: 0 };

@Injectable({ providedIn: 'root' })
export class CmsFacade {
  private readonly api = inject(CmsApiService);
  readonly language = inject(LanguageService);
  private readonly states = signal<Record<string, PageState>>({});
  private readonly inFlight = new Set<string>();

  constructor() {
    this.api
      .getLanguages()
      .pipe(take(1))
      .subscribe({ next: (response) => this.language.setAvailable(response.items) });

    effect(() => {
      this.language.current();
      untracked(() => this.loadShell());
    });
  }

  page(slug: string) {
    return computed(() => this.state(slug)().page);
  }

  state(slug: string) {
    return computed(() => this.states()[this.key(slug)] ?? EMPTY_STATE);
  }

  loadPage(slug: string, force = false): void {
    const key = this.key(slug);
    const current = this.states()[key];
    const cacheValid = current && Date.now() - current.loadedAt < environment.cmsCacheTtlMs;
    if (!force && (cacheValid || this.inFlight.has(key))) return;

    this.inFlight.add(key);
    this.patch(key, { page: current?.page ?? null, status: 'loading', error: null, loadedAt: current?.loadedAt ?? 0 });
    const language = this.language.current();

    this.api
      .getPageBySlug(slug, language)
      .pipe(take(1))
      .subscribe({
        next: (response) => {
          this.inFlight.delete(key);
          this.patch(key, {
            page: normalisePage(response.page),
            status: 'ready',
            error: null,
            loadedAt: Date.now(),
          });
        },
        error: () => {
          this.inFlight.delete(key);
          this.patch(key, {
            page: current?.page ?? null,
            status: 'error',
            error: 'CONTENT_UNAVAILABLE',
            loadedAt: current?.loadedAt ?? 0,
          });
        },
      });
  }

  refresh(slug: string): void {
    this.loadPage(slug, true);
  }

  private loadShell(): void {
    this.loadPage('page-menu');
    this.loadPage('page-footer');
  }

  private key(slug: string): string {
    return `${this.language.current()}:${slug}`;
  }

  private patch(key: string, state: PageState): void {
    this.states.update((states) => ({ ...states, [key]: state }));
  }
}
