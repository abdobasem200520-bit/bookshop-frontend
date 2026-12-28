import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { ProductService } from '../../../services/product';

@Component({
  imports: [FormsModule],
  selector: 'app-filter',
  styleUrl: './filter.css',
  templateUrl: './filter.html',
})
export class Filter {
  readonly productService = inject(ProductService);

  // "self-development" -> "Self Development"
  label(category: string): string {
    return category
      .split('-')
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join(' ');
  }

  onCategoryChange(value: string) {
    this.productService.category.set(value);
    this.productService.page.set(1);
  }
}
