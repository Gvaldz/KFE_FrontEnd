import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { CATEGORY_NAMES, Product } from '../../../core/models/product.model';
import { ProductService } from '../../../core/services/product-service';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CurrencyPipe],
  templateUrl: './product-card.html',
})
export class ProductCard {
  private productService = inject(ProductService);

  @Input({ required: true }) product!: Product;
  @Output() add = new EventEmitter<Product>();

  get categoryName(): string {
    return CATEGORY_NAMES[this.product.CategoryID] ?? 'Otro';
  }

  get imageUrl(): string {
    return this.productService.getImageUrl(this.product.ImageURL);
  }
}
