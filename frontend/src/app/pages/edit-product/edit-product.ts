import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

import { ProductService } from '../../core/services/product.service';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-edit-product',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink
  ],
  templateUrl: './edit-product.html',
  styleUrl: './edit-product.css'
})
export class EditProduct implements OnInit {

  productId!: number;

  product: Product = {
    name: '',
    price: 0,
    category: '',
    stock: 0,
    description: ''
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private productService: ProductService
  ) {}

  ngOnInit(): void {

    this.productId = Number(
      this.route.snapshot.paramMap.get('id')
    );

    this.loadProduct();
  }

  loadProduct(): void {

    this.productService
      .getProductById(this.productId)
      .subscribe({

        next: (data) => {

          this.product = data;
        },

        error: (err) => {

          console.error(err);
        }
      });
  }

  updateProduct(): void {

    this.productService
      .updateProduct(
        this.productId,
        this.product
      )
      .subscribe({

        next: () => {

          alert('Product Updated Successfully');

          this.router.navigate(['/dashboard']);
        },

        error: (err) => {

          console.error(err);

          alert('Failed To Update Product');
        }
      });
  }
}