import { Component, inject, input } from '@angular/core';
import { Router } from '@angular/router';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';

import { IProduct, IProductImage } from '../../../models/product';
import { ProductService } from '../../../services/product';
import { EditModal } from '../edit-modal/edit-modal';
import { DeleteModal } from '../delete-modal/delete-modal';

@Component({
  imports: [],
  selector: 'app-admin-card',
  styleUrl: './admin-card.css',
  templateUrl: './admin-card.html',
})
export class AdminCard {
  readonly product = input.required<IProduct>();

  private readonly router = inject(Router);
  private readonly productService = inject(ProductService);
  private readonly modalService = inject(NgbModal);

  // some documents store the image as a plain URL string, others as { url, public_id }
  imageUrl(): string {
    const image = this.product().image as IProductImage | string | undefined;
    if (!image) return "";
    return typeof image === "string" ? image : image.url;
  }

  showMore() {
    this.router.navigateByUrl('/products/' + this.product()._id);
  }

  openEdit() {
    this.productService.id.set(this.product()._id);
    this.modalService.open(EditModal);
  }

  openDelete() {
    this.productService.id.set(this.product()._id);
    this.modalService.open(DeleteModal);
  }
}
