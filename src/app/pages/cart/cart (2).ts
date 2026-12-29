import { Component, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { toast } from 'ngx-sonner';

import { CartService, IOrder, IShipping } from '../../services/cart';

@Component({
  imports: [CurrencyPipe, RouterLink],
  selector: 'app-cart',
  styleUrl: './cart.css',
  templateUrl: './cart.html',
})
export class Cart {
  readonly cartService = inject(CartService);

  readonly placing = signal(false);
  readonly placed = signal<IOrder | undefined>(undefined);
  readonly shipping = signal<IShipping>({ fullName: '', phone: '', address: '', notes: '' });

  setField(field: keyof IShipping, event: Event) {
    const value = (event.target as HTMLInputElement | HTMLTextAreaElement).value;
    this.shipping.set({ ...this.shipping(), [field]: value });
  }

  orderNumber(order: IOrder): string {
    return order._id.slice(-6).toUpperCase();
  }

  async placeOrder() {
    const shipping = this.shipping();
    if (!shipping.fullName.trim() || !shipping.phone.trim() || !shipping.address.trim()) {
      toast.error('Please fill in your name, phone and address');
      return;
    }

    this.placing.set(true);
    try {
      const response = await this.cartService.placeOrder(shipping);
      this.placed.set(response.data);
      toast.success('Order placed');
    } catch (error: any) {
      toast.error(error?.error?.message ?? 'Cannot place the order right now');
    } finally {
      this.placing.set(false);
    }
  }
}
