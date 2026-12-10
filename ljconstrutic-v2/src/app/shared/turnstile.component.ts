import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  inject,
  input,
  OnDestroy,
  output,
  PLATFORM_ID,
  signal,
  viewChild,
} from '@angular/core';

interface TurnstileApi {
  render(container: HTMLElement, options: Record<string, unknown>): string;
  reset(widgetId?: string): void;
  remove(widgetId: string): void;
}

interface TurnstileWindow extends Window {
  turnstile?: TurnstileApi;
}

@Component({
  selector: 'app-turnstile',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div #container class="turnstile" aria-label="Security verification"></div>
    @if (loadError()) { <p class="field-error" role="alert">{{ loadError() }}</p> }
  `,
})
export class TurnstileComponent implements AfterViewInit, OnDestroy {
  private static scriptPromise: Promise<TurnstileApi> | null = null;
  private readonly document = inject(DOCUMENT);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly container = viewChild.required<ElementRef<HTMLElement>>('container');
  readonly siteKey = input.required<string>();
  readonly tokenChange = output<string>();
  readonly loadError = signal('');
  private api: TurnstileApi | null = null;
  private widgetId: string | null = null;
  private destroyed = false;

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    this.loadApi()
      .then((api) => {
        if (this.destroyed) return;
        this.api = api;
        this.widgetId = api.render(this.container().nativeElement, {
          sitekey: this.siteKey(),
          callback: (token: string) => this.tokenChange.emit(token),
          'expired-callback': () => this.tokenChange.emit(''),
          'error-callback': () => this.tokenChange.emit(''),
        });
      })
      .catch(() => {
        this.loadError.set('Security verification is unavailable.');
        this.tokenChange.emit('');
      });
  }

  reset(): void {
    this.tokenChange.emit('');
    if (this.api && this.widgetId) this.api.reset(this.widgetId);
  }

  ngOnDestroy(): void {
    this.destroyed = true;
    if (this.api && this.widgetId) this.api.remove(this.widgetId);
  }

  private loadApi(): Promise<TurnstileApi> {
    const browserWindow = this.document.defaultView as TurnstileWindow | null;
    if (!browserWindow) return Promise.reject(new Error('Window unavailable'));
    if (browserWindow.turnstile) return Promise.resolve(browserWindow.turnstile);
    if (TurnstileComponent.scriptPromise) return TurnstileComponent.scriptPromise;

    TurnstileComponent.scriptPromise = new Promise<TurnstileApi>((resolve, reject) => {
      const script = this.document.createElement('script');
      script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
      script.async = true;
      script.defer = true;
      script.addEventListener('load', () => browserWindow.turnstile ? resolve(browserWindow.turnstile) : reject(), { once: true });
      script.addEventListener('error', () => reject(), { once: true });
      this.document.head.appendChild(script);
    });
    return TurnstileComponent.scriptPromise;
  }
}
