import { Component, OnInit, inject, input } from '@angular/core';
import { Router } from '@angular/router';

import { ProductService } from '../../services/product';
import { Card } from '../../components/products/card/card';
import { Placeholder } from '../../components/products/placeholder/placeholder';

@Component({
  imports: [Card, Placeholder],
  selector: 'app-product-details',
  styleUrl: './product-details.css',
  templateUrl: './product-details.html',
})
export class ProductDetails implements OnInit {
  readonly productService = inject(ProductService);
  readonly router = inject(Router);
  readonly id = input<string>();

  ngOnInit() {
    this.productService.id.set(this.id());
  }
}
