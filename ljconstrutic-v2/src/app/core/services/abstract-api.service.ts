import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { inject } from '@angular/core';
import { Observable } from 'rxjs';
import { API_BASE_URL } from '../../../api.tokens';

type RequestOptions = {
  headers?: HttpHeaders | Record<string, string | string[]>;
  params?:
    | HttpParams
    | Record<string, string | number | boolean | readonly (string | number | boolean)[]>;
};

export abstract class AbstractApiService {
  protected readonly http = inject(HttpClient);
  protected readonly baseUrl = inject(API_BASE_URL);
  protected readonly resource: string;

  constructor(endpoint: string) {
    this.resource = `${this.baseUrl}${endpoint}`;
  }

  protected get<T>(path = '', options?: RequestOptions): Observable<T> {
    return this.http.get<T>(`${this.resource}${path}`, options);
  }

  protected post<T>(path = '', body?: unknown, options?: RequestOptions): Observable<T> {
    return this.http.post<T>(`${this.resource}${path}`, body, options);
  }
}
