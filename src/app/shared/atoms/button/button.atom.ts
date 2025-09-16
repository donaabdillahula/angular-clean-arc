// src/app/shared/atoms/button/button.atom.ts
import { Component, input } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'ui-button',
  standalone: true,
  imports: [MatButtonModule],
  template: `<button mat-raised-button [disabled]="disabled()"><ng-content/></button>`
})
export class ButtonAtom {
  disabled = input(false);
}
