import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';

import { ProductService } from '../../core/services/product.service';
import { AuthService } from '../../core/services/auth.service';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {

  products: Product[] = [];

  stats = [
    {
      title: 'Total Products',
      value: '0',
      subtitle: 'Products in database'
    },
    {
      title: 'Categories',
      value: '0',
      subtitle: 'Available categories'
    },
    {
      title: 'Low Stock Items',
      value: '0',
      subtitle: 'Stock less than 10'
    },
    {
      title: 'Total Inventory',
      value: '0',
      subtitle: 'Total available stock'
    }
  ];

  constructor(
    private productService: ProductService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {

    console.log('Dashboard Loaded');

    this.loadProducts();
  }

  loadProducts(): void {

    console.log('Calling API...');

    this.productService.getAllProducts()
      .subscribe({

        next: (data) => {

          console.log('Products Received:', data);

          this.products = data;

          this.calculateStats();

          console.log('Stats Updated:', this.stats);
        },

        error: (err) => {

          console.error('API ERROR:', err);
        }
      });
  }

  calculateStats(): void {

    const totalProducts = this.products.length;

    const categories = new Set(
      this.products.map(p => p.category)
    ).size;

    const lowStock = this.products.filter(
      p => p.stock < 10
    ).length;

    const inventory = this.products.reduce(
      (sum, p) => sum + p.stock,
      0
    );

    this.stats[0].value = totalProducts.toString();
    this.stats[1].value = categories.toString();
    this.stats[2].value = lowStock.toString();
    this.stats[3].value = inventory.toString();
  }

  deleteProduct(id?: number): void {

    if (!id) return;

    if (!confirm('Delete this product?')) {
      return;
    }

    this.productService.deleteProduct(id)
      .subscribe({

        next: () => {

          this.loadProducts();

          alert('Product Deleted');
        },

        error: (err) => {

          console.error(err);
        }
      });
  }

  logout(): void {
    if (confirm('Are you sure you want to log out?')) {
      this.authService.logout().subscribe({
        next: () => {
          this.router.navigate(['/login']);
        },
        error: () => {
          this.router.navigate(['/login']);
        }
      });
    }
  }
}