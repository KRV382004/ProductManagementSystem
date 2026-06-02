import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { Observable } from 'rxjs';

import { Product } from '../../models/product.model';

import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private apiUrl = environment.apiUrl;

  constructor(
    private http: HttpClient
  ) {}

  getAllProducts(): Observable<Product[]> {

    return this.http.get<Product[]>(
      `${this.apiUrl}/products`
    );
  }

  getProductById(
    id: number
  ): Observable<Product> {

    return this.http.get<Product>(
      `${this.apiUrl}/products/${id}`
    );
  }

  createProduct(
    product: Product
  ): Observable<Product> {

    return this.http.post<Product>(
      `${this.apiUrl}/products`,
      product
    );
  }

  updateProduct(
    id: number,
    product: Product
  ): Observable<Product> {

    return this.http.put<Product>(
      `${this.apiUrl}/products/${id}`,
      product
    );
  }

  deleteProduct(
    id: number
  ): Observable<string> {

    return this.http.delete(
      `${this.apiUrl}/products/${id}`,
      {
        responseType: 'text'
      }
    );
  }
}