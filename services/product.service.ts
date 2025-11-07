import { ApiService } from './api.service';

export type Product = {
  id: number;
  name: string;
  price: number;
  description: string;
};

export class ProductService extends ApiService {
  constructor() {
    super({ scope: 'products', version: '1' });
  }

  public async getProducts() {
    return this.get<Product[]>('/');
  }
}
