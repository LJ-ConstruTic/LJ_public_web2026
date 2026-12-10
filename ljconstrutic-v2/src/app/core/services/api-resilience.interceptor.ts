import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { retry, throwError, timer, timeout } from 'rxjs';
import { environment } from '../../../environments/environment';

export const apiResilienceInterceptor: HttpInterceptorFn = (request, next) => {
  const response = next(request).pipe(timeout(environment.production ? 12_000 : 2_500));
  if (request.method !== 'GET') return response;

  return response.pipe(
    retry({
      count: 1,
      delay: (error: unknown) => {
        const status = error instanceof HttpErrorResponse ? error.status : 0;
        return status === 0 || status >= 500 ? timer(350) : throwError(() => error);
      },
    }),
  );
};
