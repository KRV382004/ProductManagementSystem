import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { ProductService } from '../../core/services/product.service';

@Component({
  selector: 'app-add-product',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './add-product.html',
  styleUrl: './add-product.css'
})
export class AddProduct {

  productForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private productService: ProductService,
    private router: Router
  ) {

    this.productForm = this.fb.group({

      name: [
        '',
        Validators.required
      ],

      price: [
        '',
        [
          Validators.required,
          Validators.min(1)
        ]
      ],

      category: [
        '',
        Validators.required
      ],

      stock: [
        '',
        [
          Validators.required,
          Validators.min(0)
        ]
      ],

      description: ['']
    });
  }

  onSubmit(): void {

    if (this.productForm.invalid) {

      alert('Please fill all required fields');

      return;
    }

    this.productService
      .createProduct(
        this.productForm.value
      )
      .subscribe({

        next: () => {

          alert(
            'Product Added Successfully'
          );

          this.router.navigate(
            ['/dashboard']
          );
        },

        error: (error) => {

          console.error(error);

          alert(
            'Failed to Add Product'
          );
        }
      });
  }
}