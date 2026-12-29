import { Component, OnInit, inject, signal } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';

import { AuthService } from '../../../services/auth';
import { CartService, IOrder } from '../../../services/cart';
import { IUser } from '../../../models/user';

@Component({
  imports: [CurrencyPipe, DatePipe, RouterLink],
  selector: 'app-profile',
  styleUrl: './profile.css',
  templateUrl: './profile.html',
})
export class Profile implements OnInit {
  private readonly authService = inject(AuthService);
  private readonly cartService = inject(CartService);

  readonly user = signal<IUser | undefined>(undefined);
  readonly orders = signal<IOrder[]>([]);
  readonly loadingOrders = signal(true);

  async ngOnInit() {
    const response = await this.authService.getProfile();
    this.user.set(response.data);

    try {
      this.orders.set(await this.cartService.myOrders());
    } catch {
      this.orders.set([]);
    } finally {
      this.loadingOrders.set(false);
    }
  }

  orderNumber(order: IOrder): string {
    return order._id.slice(-6).toUpperCase();
  }
}
