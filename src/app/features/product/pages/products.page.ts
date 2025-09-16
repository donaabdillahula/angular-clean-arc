import { Component, inject, OnInit, signal } from '@angular/core';
import { Router } from '@angular/router';
import { ProductStore } from '../../../infrastructure/product/product.store';
import { ListProducts, DeleteProduct } from '../../../application/product/product.usecase';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule }  from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { ProductFormDialog } from '../components/product-form-dialog.component';
import { DecimalPipe } from '@angular/common';

@Component({
  selector: 'products-page',
  standalone: true,
  imports: [MatTableModule, MatIconModule, MatButtonModule, MatDialogModule, MatSnackBarModule, DecimalPipe],
  template: `
  <div class="toolbar">
    <h2>Products</h2>
    <button mat-raised-button color="primary" (click)="openCreate()">Add Product</button>
  </div>

  <table mat-table [dataSource]="store.items()" class="mat-elevation-z1">
    <ng-container matColumnDef="name">
      <th mat-header-cell *matHeaderCellDef>Name</th>
      <td mat-cell *matCellDef="let p">{{ p.name }}</td>
    </ng-container>

    <ng-container matColumnDef="sku">
      <th mat-header-cell *matHeaderCellDef>SKU</th>
      <td mat-cell *matCellDef="let p">{{ p.sku }}</td>
    </ng-container>

    <ng-container matColumnDef="price">
      <th mat-header-cell *matHeaderCellDef>Price</th>
      <td mat-cell *matCellDef="let p">{{ p.price | number:'1.0-0' }}</td>
    </ng-container>

    <ng-container matColumnDef="stock">
      <th mat-header-cell *matHeaderCellDef>Stock</th>
      <td mat-cell *matCellDef="let p">{{ p.stock }}</td>
    </ng-container>

    <ng-container matColumnDef="actions">
      <th mat-header-cell *matHeaderCellDef>Actions</th>
      <td mat-cell *matCellDef="let p">
        <button mat-icon-button color="primary" (click)="openEdit(p.id)"><mat-icon>edit</mat-icon></button>
        <button mat-icon-button color="warn" (click)="onDelete(p.id)"><mat-icon>delete</mat-icon></button>
      </td>
    </ng-container>

    <tr mat-header-row *matHeaderRowDef="cols"></tr>
    <tr mat-row *matRowDef="let row; columns: cols;"></tr>
  </table>
  `,
  styles:[`
    .toolbar{display:flex;align-items:center;justify-content:space-between;margin:16px 0}
    table{width:100%}
  `]
})
export class ProductsPage implements OnInit {
  store = inject(ProductStore);
  list  = inject(ListProducts);
  del   = inject(DeleteProduct);
  snack = inject(MatSnackBar);
  dlg   = inject(MatDialog);
  cols = ['name','sku','price','stock','actions'];

  async ngOnInit(){ await this.list.execute(); }

  openCreate(){
    this.dlg.open(ProductFormDialog, { data: { mode: 'create' } });
  }
  openEdit(id: string){
    this.dlg.open(ProductFormDialog, { data: { mode: 'edit', id } });
  }
  async onDelete(id: string){
    if (!confirm('Delete this product?')) return;
    await this.del.execute(id);
    this.snack.open('Product deleted', 'OK', { duration: 2000 });
  }
}
