// src/app/shared/molecules/login-form/login-form.molecule.ts
import { Component, output, signal } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { ButtonAtom } from '../../atoms/button/button.atom';
import { TextFieldAtom } from '../../atoms/text-field/text-field.atom';

@Component({
  selector: 'ui-login-form',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatCardModule,
    MatProgressBarModule,
    ButtonAtom,          // 👈 standalone component
    TextFieldAtom        // 👈 standalone component
  ],
  template: `
  <mat-card class="login-card">
    <h2>Sign in</h2>
    <form [formGroup]="form" (ngSubmit)="submitted.emit(form.getRawValue())">
      <ui-text-field label="Email" />
      <ui-text-field label="Password" [type]="'password'" />
      <div class="mt">
        <ui-button [disabled]="form.invalid">Login</ui-button>
      </div>
    </form>

    @if (loading()) {
      <mat-progress-bar mode="indeterminate"></mat-progress-bar>
    }
  </mat-card>
  `,
  styles:[`.login-card{max-width:360px;margin:64px auto;padding:16px}.mt{margin-top:12px}`]
})
export class LoginFormMolecule {
  submitted = output<{email:string; password:string}>();
  private fb = new FormBuilder();
  form = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required]
  });
  loading = signal(false);
}
