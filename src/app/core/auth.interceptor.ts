import { inject } from '@angular/core';
import { HttpInterceptorFn } from '@angular/common/http';
import { AuthStore } from '../infrastructure/auth/login.store';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = inject(AuthStore).token();
  return token
    ? next(req.clone({ setHeaders: { Authorization: `Bearer ${token.accessToken}` } }))
    : next(req);
};
