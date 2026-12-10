import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';
import { ApiErrorDetail } from '../models/api-error.models';

export const apiErrorInterceptor: HttpInterceptorFn = (request, next) =>
  next(request).pipe(
    catchError((error: unknown) =>
      throwError(() =>
        error instanceof HttpErrorResponse ? parseApiError(error) : error,
      ),
    ),
  );

function parseApiError(errorResponse: HttpErrorResponse): ApiErrorDetail {
  const body = errorResponse.error;
  const payload = body && typeof body === 'object' ? (body.error ?? body) : null;
  const requestId =
    (payload && typeof payload === 'object' && typeof payload.requestId === 'string'
      ? payload.requestId
      : null) ?? errorResponse.headers?.get('X-Request-Id');

  return {
    status: errorResponse.status,
    code:
      payload && typeof payload === 'object' && typeof payload.code === 'string'
        ? payload.code
        : 'UNKNOWN',
    message:
      payload && typeof payload === 'object' && typeof payload.message === 'string'
        ? payload.message
        : defaultMessage(errorResponse.status),
    requestId,
    details:
      payload && typeof payload === 'object' && Array.isArray(payload.details)
        ? payload.details
        : [],
  };
}

function defaultMessage(status: number): string {
  switch (status) {
    case 0:
      return 'No se pudo conectar con la API.';
    case 400:
      return 'Revisa los datos enviados.';
    case 401:
    case 403:
      return 'La API rechazó la solicitud.';
    case 404:
      return 'No se encontró el recurso solicitado.';
    case 422:
      return 'El contenido no está disponible en este idioma.';
    case 429:
      return 'Se alcanzó el límite temporal de solicitudes.';
    case 500:
    case 502:
    case 503:
    case 504:
      return 'El servicio de contenidos no está disponible temporalmente.';
    default:
      return 'No se pudo completar la solicitud.';
  }
}
