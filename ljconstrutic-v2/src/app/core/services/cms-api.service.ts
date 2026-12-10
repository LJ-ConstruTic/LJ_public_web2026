import { HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, Observable, of, throwError } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  BootstrapResponse,
  ContactRequest,
  ContactResponse,
  LanguagesResponse,
  PageResponse,
} from '../models/cms.models';
import { AbstractApiService } from './abstract-api.service';
import { getPreviewPage, PREVIEW_LANGUAGES } from './preview-content.fixture';

@Injectable({ providedIn: 'root' })
export class CmsApiService extends AbstractApiService {
  constructor() {
    super('');
  }

  getBootstrap(language: string, site = 'main'): Observable<BootstrapResponse> {
    const params = new HttpParams().set('site', site).set('lang', language);
    return this.get<BootstrapResponse>('/site/bootstrap', { params });
  }

  getLanguages(): Observable<LanguagesResponse> {
    return this.get<LanguagesResponse>('/languages').pipe(
      catchError((error: unknown) =>
        environment.developmentPreviewFallback
          ? of({ items: PREVIEW_LANGUAGES })
          : throwError(() => error),
      ),
    );
  }

  getPageBySlug(slug: string, language: string, site = 'main'): Observable<PageResponse> {
    const params = new HttpParams().set('site', site).set('lang', language);
    return this.get<PageResponse>(`/pages/${encodeURIComponent(slug)}`, { params }).pipe(
      catchError((error: unknown) =>
        environment.developmentPreviewFallback
          ? of(getPreviewPage(slug, language))
          : throwError(() => error),
      ),
    );
  }

  getPageByRoute(route: string, language: string, site = 'main'): Observable<PageResponse> {
    const params = new HttpParams()
      .set('site', site)
      .set('lang', language)
      .set('route', route);
    return this.get<PageResponse>('/pages/by-route', { params });
  }

  submitContact(payload: ContactRequest): Observable<ContactResponse> {
    return this.post<ContactResponse>('/contact-requests', payload);
  }
}
