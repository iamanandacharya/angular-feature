import { inject } from '@angular/core';
import { HttpInterceptorFn, HttpRequest, HttpHandlerFn, HttpErrorResponse } from '@angular/common/http';
import { BehaviorSubject, catchError, filter, switchMap, take, throwError } from 'rxjs';
import { AuthService } from '../services/auth.service';

let isRefreshing = false;
const refreshTokenSubject = new BehaviorSubject<string | null>(null);

export const authInterceptor: HttpInterceptorFn = (req: HttpRequest<unknown>, next: HttpHandlerFn) => {
  const authService = inject(AuthService);
  const token = authService.getToken();

  const authReq = token ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } }) : req;

  return next(authReq).pipe(
    catchError((err: unknown) => {
      if (err instanceof HttpErrorResponse && err.status === 401 && !req.url.includes('/refresh')) {
        if (!isRefreshing) {
          isRefreshing = true;
          refreshTokenSubject.next(null);

          return authService.refreshToken().pipe(
            switchMap(({ token: newToken }) => {
              isRefreshing = false;
              refreshTokenSubject.next(newToken);
              const retryReq = req.clone({ setHeaders: { Authorization: `Bearer ${newToken}` } });
              return next(retryReq);
            }),
            catchError((innerErr) => {
              isRefreshing = false;
              authService.logout();
              return throwError(() => innerErr);
            })
          );
        } else {
          return refreshTokenSubject.pipe(
            filter((t) => t !== null),
            take(1),
            switchMap((t) => {
              const retryReq = req.clone({ setHeaders: { Authorization: `Bearer ${t}` } });
              return next(retryReq);
            })
          );
        }
      }
      return throwError(() => err);
    })
  );
};

export default authInterceptor;
