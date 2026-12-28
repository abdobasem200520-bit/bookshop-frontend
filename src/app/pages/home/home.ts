import { Component, inject } from '@angular/core';

import { ProductService } from '../../services/product';
import { Card } from '../../components/products/card/card';

@Component({
  imports: [Card],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  readonly productService = inject(ProductService);
}

