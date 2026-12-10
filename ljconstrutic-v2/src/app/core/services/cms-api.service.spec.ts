import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideZonelessChangeDetection } from '@angular/core';
import { API_BASE_URL } from '../../../api.tokens';
import { ContactRequest, PageResponse } from '../models/cms.models';
import { CmsApiService } from './cms-api.service';

describe('CmsApiService API contract', () => {
  let service: CmsApiService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideZonelessChangeDetection(),
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: API_BASE_URL, useValue: '/v2' },
      ],
    });

    service = TestBed.inject(CmsApiService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('loads the language catalogue from the same endpoint as the parent project', () => {
    service.getLanguages().subscribe((response) => expect(response.items[0]?.code).toBe('pt'));

    const request = http.expectOne('/v2/languages');
    expect(request.request.method).toBe('GET');
    request.flush({
      items: [{ code: 'pt', name: 'Português de Angola', nativeName: 'Português', order: 1 }],
    });
  });

  it('loads a page by slug with site and language parameters', () => {
    service.getPageBySlug('page-home', 'pt').subscribe();

    const request = http.expectOne(
      (candidate) => candidate.url === '/v2/pages/page-home',
    );
    expect(request.request.method).toBe('GET');
    expect(request.request.params.get('site')).toBe('main');
    expect(request.request.params.get('lang')).toBe('pt');
    request.flush(pageResponse());
  });

  it('supports the bootstrap and route endpoints defined by the parent project', () => {
    service.getBootstrap('es').subscribe();
    const bootstrap = http.expectOne(
      (candidate) => candidate.url === '/v2/site/bootstrap',
    );
    expect(bootstrap.request.params.get('site')).toBe('main');
    expect(bootstrap.request.params.get('lang')).toBe('es');
    bootstrap.flush({ site: {}, language: 'es', languages: [], sections: [] });

    service.getPageByRoute('/about', 'es').subscribe();
    const pageByRoute = http.expectOne(
      (candidate) => candidate.url === '/v2/pages/by-route',
    );
    expect(pageByRoute.request.params.get('site')).toBe('main');
    expect(pageByRoute.request.params.get('lang')).toBe('es');
    expect(pageByRoute.request.params.get('route')).toBe('/about');
    pageByRoute.flush(pageResponse());
  });

  it('posts contact requests without simulating a successful response', () => {
    const payload: ContactRequest = {
      name: 'Test',
      email: 'test@example.com',
      message: 'Test request',
      website: '',
      captchaToken: 'test-token',
    };

    service.submitContact(payload).subscribe();

    const request = http.expectOne('/v2/contact-requests');
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual(payload);
    request.flush({ requestId: 'test-id', status: 'received' });
  });
});

function pageResponse(): PageResponse {
  return {
    page: {
      id: 'test-page',
      slug: 'page-home',
      route: '/',
      pageType: 'home',
      language: 'pt',
      fallbackLanguage: null,
      title: 'Test',
      description: null,
      seo: null,
      sections: [],
    },
    meta: { generatedAt: '2026-12-10T00:00:00Z', etag: 'test' },
  };
}
