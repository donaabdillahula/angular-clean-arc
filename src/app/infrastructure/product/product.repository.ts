import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Product } from '../../domain/product';

@Injectable({ providedIn: 'root' })
export class ProductRepository {
  private http = inject(HttpClient);
  private base = `${environment.apiBaseUrl}/products`;

  list() {                          // GET /products
    return this.http.get<Product[]>(this.base).toPromise();
  }
  get(id: string) {                 // GET /products/:id
    return this.http.get<Product>(`${this.base}/${id}`).toPromise();
  }
  create(input: Omit<Product, 'id'|'createdAt'|'updatedAt'>) { // POST /products
    return this.http.post<Product>(this.base, input).toPromise();
  }
  update(id: string, input: Partial<Omit<Product, 'id'>>) {    // PUT /products/:id
    return this.http.put<Product>(`${this.base}/${id}`, input).toPromise();
  }
  delete(id: string) {              // DELETE /products/:id
    return this.http.delete<void>(`${this.base}/${id}`).toPromise();
  }
}
