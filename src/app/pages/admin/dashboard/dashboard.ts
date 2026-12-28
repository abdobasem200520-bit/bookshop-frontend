import { Component, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';

import { StatsService } from '../../../services/stats';
import { IRecentProduct } from '../../../models/stats';

@Component({
  imports: [CurrencyPipe],
  selector: 'app-dashboard',
  styleUrl: './dashboard.css',
  templateUrl: './dashboard.html',
})
export class Dashboard {
  readonly stats = inject(StatsService);

  reload() {
    this.stats.dashboard.reload();
  }

  // "self-development" reads better as "Self Development" on a card
  label(value: string): string {
    if (!value) return '';
    return value
      .split('-')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  }

  share(count: number, total: number): number {
    if (!total) return 0;
    return Math.round((count / total) * 100);
  }

  initials(name: string): string {
    return (name || '?')
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((word) => word.charAt(0).toUpperCase())
      .join('');
  }

  // some documents store the image as a plain URL string, others as { url, public_id }
  imageUrl(product: IRecentProduct): string {
    const image = product.image;
    if (!image) return '';
    return typeof image === 'string' ? image : image.url;
  }
}
