// core/auth.guard.ts
import { CanActivateFn } from '@angular/router';
import { inject } from '@angular/core';
import { AuthStore } from '../infrastructure/auth/login.store';
export const authGuard: CanActivateFn = () => !!inject(AuthStore).token();
