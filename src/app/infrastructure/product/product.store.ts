import { Injectable, signal } from '@angular/core';
import { Product } from '../../domain/product';

@Injectable({ providedIn: 'root' })
export class ProductStore {
  items = signal<Product[]>([]);
  loading = signal(false);

  set(items: Product[]) { this.items.set(items); }
  add(one: Product)     { this.items.update(arr => [one, ...arr]); }
  patch(one: Product)   { this.items.update(arr => arr.map(it => it.id === one.id ? one : it)); }
  remove(id: string)    { this.items.update(arr => arr.filter(it => it.id !== id)); }
}
