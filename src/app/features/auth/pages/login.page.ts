import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { LoginUseCase } from '../../../application/auth/login.usecase';
import { LoginFormMolecule } from '../../../shared/molecules/login-form/login-form.molecule';

@Component({
  selector: 'login-page',
  standalone: true,
  imports: [LoginFormMolecule],
  providers: [LoginUseCase],
  template: `<ui-login-form (submitted)="onSubmit($event)"></ui-login-form>`
})
export class LoginPage {
  private login = inject(LoginUseCase);
  private router = inject(Router);

  async onSubmit(v: {email:string; password:string}) {
    try { await this.login.execute(v.email, v.password); this.router.navigateByUrl('/dashboard'); }
    catch { alert('Login failed'); }
  }
}
