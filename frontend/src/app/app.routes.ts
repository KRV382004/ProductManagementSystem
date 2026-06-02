import { Routes } from '@angular/router';

import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { Dashboard } from './pages/dashboard/dashboard';
import { AddProduct } from './pages/add-product/add-product';
import { EditProduct } from './pages/edit-product/edit-product';
import { ProductDetails } from './pages/product-details/product-details';
import { NotFound } from './pages/not-found/not-found';

import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },

  {
    path: 'login',
    component: Login
  },

  {
    path: 'register',
    component: Register
  },

  {
    path: 'dashboard',
    component: Dashboard,
    canActivate: [authGuard]
  },

  {
    path: 'add-product',
    component: AddProduct,
    canActivate: [authGuard]
  },

  {
    path: 'edit-product/:id',
    component: EditProduct,
    canActivate: [authGuard]
  },

  {
    path: 'product/:id',
    component: ProductDetails,
    canActivate: [authGuard]
  },

  {
    path: '**',
    component: NotFound
  }
];