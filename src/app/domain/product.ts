export interface Product {
  id: string;
  name: string;
  sku: string;
  price: number;
  stock: number;
  createdAt?: string; // ISO
  updatedAt?: string; // ISO
}
