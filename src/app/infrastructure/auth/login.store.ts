import { Injectable, signal } from '@angular/core';
import { User, AuthToken } from '../../domain/auth';

@Injectable({ providedIn: 'root' })
export class AuthStore {
  user = signal<User | null>(null);
  token = signal<AuthToken | null>(null);

  setUser(user: User, token: AuthToken) {
    this.user.set(user);
    this.token.set(token);
    localStorage.setItem('auth', JSON.stringify({ user, token }));
  }

  hydrate() {
    const raw = localStorage.getItem('auth');
    if (raw) {
      const { user, token } = JSON.parse(raw);
      this.user.set(user);
      this.token.set(token);
    }
  }

  clear() {
    this.user.set(null);
    this.token.set(null);
    localStorage.removeItem('auth');
  }
}
