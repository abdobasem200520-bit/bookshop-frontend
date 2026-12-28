import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';

import { AuthService } from '../services/auth';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  const token = authService.getToken();
  const request = token
    ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } })
    : req;

  // a 401 means the token is missing, expired or revoked: clear it and go to login
  const isAuthCall = /\/auth\/(login|signup|confirm-email|forget-password|reset-password)/.test(req.url);

  return next(request).pipe(
    catchError((error: unknown) => {
      if (!isAuthCall && error instanceof HttpErrorResponse && error.status === 401) {
        authService.logout();
        router.navigateByUrl('/auth/login');
      }
      return throwError(() => error);
    }),
  );
};
