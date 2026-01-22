import {
  HttpInterceptorFn,
  HttpRequest,
  HttpHandlerFn,
  HttpEvent,
  HttpErrorResponse
} from '@angular/common/http';
import { inject } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { catchError, switchMap } from 'rxjs/operators';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';

export const jwtInterceptor: HttpInterceptorFn = (
  req: HttpRequest<any>,
  next: HttpHandlerFn
): Observable<HttpEvent<any>> => {
  const authService = inject(AuthService);
  const router = inject(Router);

  // Obtener token actual
  const token = authService.getAccessToken();
  let authReq = token ? addTokenToRequest(req, token) : req;

  return next(authReq).pipe(
    catchError((error) => {
      // Verificar si es error 401 y no es una petición de refresh
      if (
        error instanceof HttpErrorResponse &&
        error.status === 401 &&
        !req.url.includes('/auth/refresh')
      ) {
        return handle401Error(req, next, authService, router);
      }
      return throwError(() => error);
    })
  );
};

// Helper: Añade token a la petición
const addTokenToRequest = (req: HttpRequest<any>, token: string): HttpRequest<any> => {
  return req.clone({
    setHeaders: {
      Authorization: `Bearer ${token}`
    }
  });
};

// Helper: Maneja errores 401
const handle401Error = (
  req: HttpRequest<any>,
  next: HttpHandlerFn,
  authService: AuthService,
  router: Router
): Observable<HttpEvent<any>> => {
  return authService.refreshToken().pipe(
    switchMap((newToken: string) => {
      // Reintentar petición original con nuevo token
      const newReq = addTokenToRequest(req, newToken);
      return next(newReq);
    }),
    catchError((refreshError) => {
      // Si falla el refresh, hacer logout
      authService.logout();
      router.navigate(['/login']);
      return throwError(() => refreshError);
    })
  );
};
