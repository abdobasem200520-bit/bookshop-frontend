import { Component, input } from '@angular/core';
import { CurrencyPipe, SlicePipe } from '@angular/common';

import { IProductImage, ProductModel } from '../../../models/product';

@Component({
  imports: [CurrencyPipe, SlicePipe],
  selector: 'app-card',
  styleUrl: './card.css',
  templateUrl: './card.html',
})
export class Card {
  readonly product = input.required<ProductModel>();

  // some documents store the image as a plain URL string, others as { url, public_id }
  imageUrl(): string {
    const image = this.product().image as IProductImage | string | undefined;
    if (!image) return "";
    return typeof image === "string" ? image : image.url;
  }
}
