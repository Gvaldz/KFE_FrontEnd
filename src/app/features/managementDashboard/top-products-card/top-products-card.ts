import { Component, Input, inject } from '@angular/core';
import { ProductReportItem } from '../../../core/models/sale.model';
import { ProductService } from '../../../core/services/product-service';

@Component({
  selector: 'app-top-products-card',
  standalone: true,
  templateUrl: './top-products-card.html',
})
export class TopProductsCard {
  private productService = inject(ProductService);

  @Input() topProducts: ProductReportItem[] = [];

  getImageUrl(path: string): string {
    return this.productService.getImageUrl(path);
  }
}
