import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  EventEmitter,
  inject,
  Input,
  OnDestroy,
  Output,
  PLATFORM_ID,
  signal,
  ViewChild,
} from '@angular/core';

interface TurnstileRenderOptions {
  sitekey: string;
  callback: (token: string) => void;
  'expired-callback': () => void;
  'error-callback': () => void;
}

interface TurnstileApi {
  render(container: HTMLElement, options: TurnstileRenderOptions): string;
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
    <div #widgetContainer class="turnstile-widget" aria-label="Verificación de seguridad"></div>
    @if (loadError()) {
      <p class="turnstile-error" role="alert" aria-live="assertive">{{ loadError() }}</p>
    }
  `,
  styles: `
    :host {
      display: block;
    }

    .turnstile-widget {
      min-height: 65px;
    }

    .turnstile-error {
      margin: 0.35rem 0 0;
      color: var(--error);
      font-size: 0.8rem;
    }
  `,
})
export class TurnstileComponent implements AfterViewInit, OnDestroy {
  private static readonly scriptId = 'cloudflare-turnstile-script';
  private static readonly scriptUrl =
    'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
  private static scriptPromise: Promise<TurnstileApi> | null = null;

  private readonly document = inject(DOCUMENT);
  private readonly platformId = inject(PLATFORM_ID);

  @Input({ required: true }) siteKey = '';
  @Output() readonly tokenChange = new EventEmitter<string>();
  @ViewChild('widgetContainer', { static: true })
  private readonly widgetContainer!: ElementRef<HTMLElement>;

  readonly loadError = signal('');

  private api: TurnstileApi | null = null;
  private widgetId: string | null = null;
  private destroyed = false;

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    if (!this.siteKey.trim()) {
      this.loadError.set('La verificación de seguridad no está configurada.');
      this.tokenChange.emit('');
      return;
    }

    this.loadApi()
      .then((api) => {
        if (this.destroyed) return;

        this.api = api;
        this.widgetId = api.render(this.widgetContainer.nativeElement, {
          sitekey: this.siteKey,
          callback: (token) => {
            this.loadError.set('');
            this.tokenChange.emit(token);
          },
          'expired-callback': () => this.invalidateToken(),
          'error-callback': () => {
            this.loadError.set('No se pudo completar la verificación de seguridad.');
            this.invalidateToken();
          },
        });
      })
      .catch(() => {
        if (this.destroyed) return;
        this.loadError.set('No se pudo cargar la verificación de seguridad.');
        this.tokenChange.emit('');
      });
  }

  reset(): void {
    this.invalidateToken();
    if (this.api && this.widgetId) {
      this.api.reset(this.widgetId);
    }
  }

  ngOnDestroy(): void {
    this.destroyed = true;
    this.tokenChange.emit('');

    if (this.api && this.widgetId) {
      this.api.remove(this.widgetId);
      this.widgetId = null;
    }
  }

  private invalidateToken(): void {
    this.tokenChange.emit('');
  }

  private loadApi(): Promise<TurnstileApi> {
    const browserWindow = this.document.defaultView as TurnstileWindow | null;
    if (!browserWindow) {
      return Promise.reject(new Error('Browser window is not available.'));
    }

    if (browserWindow.turnstile) {
      return Promise.resolve(browserWindow.turnstile);
    }

    if (TurnstileComponent.scriptPromise) {
      return TurnstileComponent.scriptPromise;
    }

    const promise = new Promise<TurnstileApi>((resolve, reject) => {
      let script = (this.document.getElementById(TurnstileComponent.scriptId) ??
        this.document.querySelector(
          `script[src="${TurnstileComponent.scriptUrl}"]`,
        )) as HTMLScriptElement | null;
      const shouldAppendScript = !script;

      const handleLoad = () => {
        if (browserWindow.turnstile) {
          resolve(browserWindow.turnstile);
        } else {
          reject(new Error('Turnstile API is not available.'));
        }
      };

      const handleError = () => reject(new Error('Turnstile script failed to load.'));

      if (!script) {
        script = this.document.createElement('script');
        script.id = TurnstileComponent.scriptId;
        script.src = TurnstileComponent.scriptUrl;
        script.async = true;
        script.defer = true;
      }

      script.addEventListener('load', handleLoad, { once: true });
      script.addEventListener('error', handleError, { once: true });

      if (shouldAppendScript) {
        this.document.head.appendChild(script);
      }
    });

    TurnstileComponent.scriptPromise = promise;
    return promise;
  }
}
