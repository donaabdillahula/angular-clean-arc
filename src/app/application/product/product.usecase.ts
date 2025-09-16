import { Injectable, inject } from '@angular/core';
import { ProductRepository } from '../../infrastructure/product/product.repository';
import { ProductStore } from '../../infrastructure/product/product.store';
import { Product } from '../../domain/product';

@Injectable({ providedIn: 'root' })
export class ListProducts {
  private repo = inject(ProductRepository);
  private store = inject(ProductStore);
  async execute() {
    this.store.loading.set(true);
    try { this.store.set(await this.repo.list() as Product[]); }
    finally { this.store.loading.set(false); }
  }
}

@Injectable({ providedIn: 'root' })
export class GetProduct {
  private repo = inject(ProductRepository);
  execute(id: string) { return this.repo.get(id); }
}

@Injectable({ providedIn: 'root' })
export class CreateProduct {
  private repo = inject(ProductRepository);
  private store = inject(ProductStore);
  async execute(input: Omit<Product,'id'|'createdAt'|'updatedAt'>) {
    const created = await this.repo.create(input) as Product;
    this.store.add(created);
    return created;
  }
}

@Injectable({ providedIn: 'root' })
export class UpdateProduct {
  private repo = inject(ProductRepository);
  private store = inject(ProductStore);
  async execute(id: string, input: Partial<Omit<Product,'id'>>) {
    const updated = await this.repo.update(id, input) as Product;
    this.store.patch(updated);
    return updated;
  }
}

@Injectable({ providedIn: 'root' })
export class DeleteProduct {
  private repo = inject(ProductRepository);
  private store = inject(ProductStore);
  async execute(id: string) {
    await this.repo.delete(id);
    this.store.remove(id);
  }
}
