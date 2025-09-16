// src/app/application/auth/login.usecase.ts
import { Injectable, inject } from '@angular/core';
import { AuthRepository } from '../../infrastructure/auth/login.repository';
import { AuthStore } from '../../infrastructure/auth/login.store';

@Injectable({ providedIn: 'root' })
export class LoginUseCase {
  private repo = inject(AuthRepository);
  private store = inject(AuthStore);

  async execute(email: string, password: string) {
    const { user, token } = await this.repo.login(email, password) as any;
    this.store.setUser(user, token);
    return user;
  }
}
