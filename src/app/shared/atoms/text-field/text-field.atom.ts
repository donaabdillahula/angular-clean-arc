// src/app/shared/atoms/text-field/text-field.atom.ts
import { Component, input } from '@angular/core';
import { ReactiveFormsModule, FormControl } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button'; // untuk mat-icon-button

@Component({
  selector: 'ui-text-field',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatButtonModule
  ],
  template: `
  <mat-form-field appearance="outline" class="w-100">
    <mat-label>{{ label() }}</mat-label>

    <input matInput [type]="visible ? 'text' : type()" [formControl]="control">

    @if (type() === 'password') {
      <button mat-icon-button matSuffix (click)="toggle()" [attr.aria-label]="'toggle password visibility'">
        <mat-icon>{{ visible ? 'visibility' : 'visibility_off' }}</mat-icon>
      </button>
    }

    @if (control.invalid && (control.dirty || control.touched)) {
      <mat-error>{{ errorText() }}</mat-error>
    }
  </mat-form-field>
  `,
  styles: [`.w-100{width:100%;}`]
})
export class TextFieldAtom {
  label = input<string>('');
  type  = input<'text'|'email'|'password'>('text');
  errorText = input<string>('Required');
  control = new FormControl<string>('', { nonNullable: true });
  visible = false;
  toggle(){ if (this.type() === 'password') this.visible = !this.visible; }
}
