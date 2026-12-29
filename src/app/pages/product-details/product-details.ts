import { Component, OnInit, inject, input } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { Router, RouterLink } from '@angular/router';

import { ProductService } from '../../services/product';
import { CartService } from '../../services/cart';
import { Placeholder } from '../../components/products/placeholder/placeholder';
import { IProductImage } from '../../models/product';

@Component({
  imports: [CurrencyPipe, RouterLink, Placeholder],
  selector: 'app-product-details',
  styleUrl: './product-details.css',
  templateUrl: './product-details.html',
})
export class ProductDetails implements OnInit {
  readonly productService = inject(ProductService);
  readonly cartService = inject(CartService);
  readonly router = inject(Router);
  readonly id = input<string>();

  ngOnInit() {
    this.productService.id.set(this.id());
  }

  // some documents store the image as a plain URL string, others as { url, public_id }
  imageUrl(): string {
    const image = this.productService.product.value()?.data?.image as IProductImage | string | undefined;
    if (!image) return '';
    return typeof image === 'string' ? image : image.url;
  }

  // one click buys the book: it goes into the cart and straight to checkout
  buyNow() {
    const product = this.productService.product.value()?.data;
    if (!product) return;
    this.cartService.add(product);
    this.router.navigateByUrl('/cart');
  }

  label(value: string): string {
    if (!value) return '';
    return value
      .split('-')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  }
}
