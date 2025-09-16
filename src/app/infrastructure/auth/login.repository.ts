import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { User, AuthToken } from '../../domain/auth';

@Injectable({ providedIn: 'root' })
export class AuthRepository {
  private http = inject(HttpClient);
  private base = environment.apiBaseUrl;

  login(email:string, password:string){
    return this.http.post<{user:User; token:AuthToken}>(`${this.base}/auth/login`, {email, password}).toPromise();
  }
  me(){ return this.http.get<User>(`${this.base}/auth/me`).toPromise(); }
  logout(){ return this.http.post<void>(`${this.base}/auth/logout`, {}).toPromise(); }
}
