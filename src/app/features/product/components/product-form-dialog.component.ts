import { Component, inject, signal, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { CreateProduct, UpdateProduct, GetProduct } from '../../../application/product/product.usecase';

type DialogData = { mode: 'create'|'edit'; id?: string };

@Component({
  selector: 'product-form-dialog',
  standalone: true,
  imports: [MatDialogModule, ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  template: `
  <h2 mat-dialog-title>{{ data.mode === 'create' ? 'Add Product' : 'Edit Product' }}</h2>
  <div mat-dialog-content>
    <form [formGroup]="form" (ngSubmit)="onSubmit()">
      <mat-form-field appearance="outline" class="w-100">
        <mat-label>Name</mat-label>
        <input matInput formControlName="name">
      </mat-form-field>

      <mat-form-field appearance="outline" class="w-100">
        <mat-label>SKU</mat-label>
        <input matInput formControlName="sku">
      </mat-form-field>

      <mat-form-field appearance="outline" class="w-100">
        <mat-label>Price</mat-label>
        <input matInput type="number" formControlName="price">
      </mat-form-field>

      <mat-form-field appearance="outline" class="w-100">
        <mat-label>Stock</mat-label>
        <input matInput type="number" formControlName="stock">
      </mat-form-field>

      <div class="actions">
        <button mat-stroked-button type="button" (click)="close()">Cancel</button>
        <button mat-raised-button color="primary" [disabled]="form.invalid">
          {{ data.mode === 'create' ? 'Create' : 'Save' }}
        </button>
      </div>
    </form>
  </div>
  `,
  styles:[`.w-100{width:100%}.actions{display:flex;gap:8px;justify-content:flex-end;margin-top:12px}`]
})
export class ProductFormDialog implements OnInit {
  data = inject<DialogData>(MAT_DIALOG_DATA);
  ref  = inject(MatDialogRef<ProductFormDialog>);
  fb   = new FormBuilder();
  create = inject(CreateProduct);
  update = inject(UpdateProduct);
  get    = inject(GetProduct);
  loading = signal(false);

  form = this.fb.nonNullable.group({
    name:  ['', Validators.required],
    sku:   ['', Validators.required],
    price: [0,  [Validators.required, Validators.min(0)]],
    stock: [0,  [Validators.required, Validators.min(0)]],
  });

  async ngOnInit() {
    if (this.data.mode === 'edit' && this.data.id) {
      this.loading.set(true);
      try {
        const p = await this.get.execute(this.data.id) as any;
        this.form.patchValue({
          name: p.name, sku: p.sku, price: p.price, stock: p.stock
        });
      } finally { this.loading.set(false); }
    }
  }

  async onSubmit() {
    const v = this.form.getRawValue();
    if (this.data.mode === 'create') {
      await this.create.execute(v);
    } else if (this.data.id) {
      await this.update.execute(this.data.id, v);
    }
    this.ref.close(true);
  }

  close(){ this.ref.close(false); }
}
