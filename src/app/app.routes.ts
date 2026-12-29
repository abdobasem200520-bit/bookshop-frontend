import { Routes } from '@angular/router';

import { MainLayout } from './layouts/main-layout/main-layout';
import { AdminLayout } from './layouts/admin-layout/admin-layout';
import { AuthLayout } from './layouts/auth-layout/auth-layout';

import { Home } from './pages/home/home';
import { About } from './pages/about/about';
import { Products } from './pages/products/products';
import { ProductDetails } from './pages/product-details/product-details';
import { Profile } from './pages/user/profile/profile';
import { Cart } from './pages/cart/cart';

import { Dashboard } from './pages/admin/dashboard/dashboard';
import { ManageProducts } from './pages/admin/manage-products/manage-products';
import { ManageUsers } from './pages/admin/manage-users/manage-users';

import { Login } from './pages/auth/login/login';
import { Signup } from './pages/auth/signup/signup';
import { ConfirmEmail } from './pages/auth/confirm-email/confirm-email';
import { ForgetPassword } from './pages/auth/forget-password/forget-password';
import { ResetPassword } from './pages/auth/reset-password/reset-password';

import { Error } from './pages/error/error';

import { authGuard } from './guards/auth-guard';
import { homeGuard } from './guards/home-guard';
import { roleGuard } from './guards/role-guard';

export const routes: Routes = [
  {
    path: '',
    component: MainLayout,
    children: [
      { path: '', redirectTo: 'home', pathMatch: 'full' },
      { path: 'home', component: Home, title: 'Home | Bookshop | Abdelrahman Basem' },
      { path: 'about', component: About, title: 'About | Bookshop | Abdelrahman Basem' },
      { path: 'products', component: Products, title: 'Books | Bookshop | Abdelrahman Basem' },
      { path: 'products/:id', component: ProductDetails, canActivate: [authGuard], title: 'Book details | Bookshop | Abdelrahman Basem' },
      { path: 'me', component: Profile, canActivate: [authGuard], title: 'My profile | Bookshop | Abdelrahman Basem' },
      { path: 'cart', component: Cart, canActivate: [authGuard], title: 'Your cart | Bookshop | Abdelrahman Basem' },
    ],
  },
  {
    path: 'admin',
    component: AdminLayout,
    canActivate: [roleGuard],
    data: { role: 'admin' },
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: Dashboard, title: 'Dashboard | Bookshop admin | Abdelrahman Basem' },
      { path: 'products', component: ManageProducts, title: 'Manage books | Bookshop admin | Abdelrahman Basem' },
      { path: 'users', component: ManageUsers, title: 'Manage users | Bookshop admin | Abdelrahman Basem' },
    ],
  },
  {
    path: 'auth',
    component: AuthLayout,
    // login and signup bounce a signed-in visitor away; the rest of the auth
    // pages must stay reachable, or a reset link opened while signed in would
    // never reach the form.
    children: [
      { path: '', redirectTo: 'login', pathMatch: 'full' },
      { path: 'login', component: Login, canActivate: [homeGuard], title: 'Log in | Bookshop | Abdelrahman Basem' },
      { path: 'signup', component: Signup, canActivate: [homeGuard], title: 'Create account | Bookshop | Abdelrahman Basem' },
      { path: 'confirm-email', component: ConfirmEmail, title: 'Confirm email | Bookshop | Abdelrahman Basem' },
      { path: 'forget-password', component: ForgetPassword, title: 'Forgot password | Bookshop | Abdelrahman Basem' },
      { path: 'reset-password/:token', component: ResetPassword, title: 'Reset password | Bookshop | Abdelrahman Basem' },
    ],
  },
  { path: '**', component: Error, title: 'Page not found | Bookshop | Abdelrahman Basem' },
];
