import { Service, computed, effect, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

import { environment } from '../../environments/environment.development';
import { IApiResponse } from '../models/api-response';
import { IProduct } from '../models/product';

export interface ICartLine {
  product: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

export interface IOrderLine {
  name: string;
  price: number;
  quantity: number;
  image: string;
}

export interface IShipping {
  fullName: string;
  phone: string;
  address: string;
  notes?: string;
}

export interface IOrder {
  _id: string;
  items: IOrderLine[];
  total: number;
  status: string;
  shipping: IShipping;
  createdAt: string;
}

const STORAGE_KEY = 'bookshop-cart';
const MAX_QUANTITY = 99;

// products keep the image either as a Cloudinary object or as a plain URL string
const imageOf = (image: IProduct['image']): string => {
  if (!image) return '';
  return typeof image === 'string' ? image : image.url || '';
};

const readCart = (): ICartLine[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

@Service()
export class CartService {
  private readonly http = inject(HttpClient);
  private readonly apiLink = environment.apiLink;

  readonly lines = signal<ICartLine[]>(readCart());
  readonly count = computed(() => this.lines().reduce((total, line) => total + line.quantity, 0));
  readonly total = computed(() => this.lines().reduce((sum, line) => sum + line.price * line.quantity, 0));

  constructor() {
    // the cart stays in this browser only, so a refresh does not empty it
    effect(() => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.lines()));
    });
  }

  add(product: IProduct, quantity = 1) {
    const id = String(product._id);
    const current = this.lines();
    const exists = current.some((line) => line.product === id);

    if (exists) {
      this.lines.set(
        current.map((line) =>
          line.product === id ? { ...line, quantity: Math.min(line.quantity + quantity, MAX_QUANTITY) } : line,
        ),
      );
      return;
    }

    this.lines.set([
      ...current,
      { product: id, name: product.name, price: product.price, image: imageOf(product.image), quantity },
    ]);
  }

  setQuantity(productId: string, quantity: number) {
    if (quantity < 1) {
      this.remove(productId);
      return;
    }

    this.lines.set(
      this.lines().map((line) =>
        line.product === productId ? { ...line, quantity: Math.min(quantity, MAX_QUANTITY) } : line,
      ),
    );
  }

  remove(productId: string) {
    this.lines.set(this.lines().filter((line) => line.product !== productId));
  }

  clear() {
    this.lines.set([]);
  }

  async placeOrder(shipping: IShipping) {
    const items = this.lines().map((line) => ({ product: line.product, quantity: line.quantity }));
    const response = await firstValueFrom(
      this.http.post<IApiResponse<IOrder>>(`${this.apiLink}/orders`, { items, shipping }),
    );
    this.clear();
    return response;
  }

  async myOrders() {
    const response = await firstValueFrom(this.http.get<IApiResponse<IOrder[]>>(`${this.apiLink}/orders/my`));
    return response.data ?? [];
  }
}
