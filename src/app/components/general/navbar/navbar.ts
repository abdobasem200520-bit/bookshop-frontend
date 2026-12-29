import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';

import { AuthService } from '../../../services/auth';
import { CartService } from '../../../services/cart';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-navbar',
  styleUrl: './navbar.css',
  templateUrl: './navbar.html',
})
export class Navbar {
  readonly authService = inject(AuthService);
  readonly cartService = inject(CartService);
  private readonly router = inject(Router);
  readonly isMenuOpen = signal(false);

  // بيقرا الـ token الحالي كل مرة
  isAdmin(): boolean {
    const token = localStorage.getItem('token');
    if (!token) return false;

    try {
      const part = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
      return JSON.parse(atob(part)).role === 'admin';
    } catch {
      return false;
    }
  }

  login() {
    this.router.navigateByUrl('/auth/login');
  }

  logout() {
    this.authService.logout();
    localStorage.removeItem('token');
    this.router.navigateByUrl('/auth/login');
  }
}
