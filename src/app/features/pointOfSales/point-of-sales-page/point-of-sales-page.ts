import { Component } from '@angular/core';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header';
import { ProductFilterBarComponent } from '../../../shared/components/product-filter-bar/product-filter-bar';
import { ProductCardComponent } from '../product-card/product-card';
import { OrderCartComponent } from '../order-cart/order-cart';

@Component({
  selector: 'app-pos-page',
  standalone: true,
  imports: [
    PageHeaderComponent,
    ProductFilterBarComponent,
    ProductCardComponent,
    OrderCartComponent,
  ],
  templateUrl: './point-of-sales-page.html',
})
export class PosPage {
  onFilterChange(filters: { search: string; categoryId: number | null }) {
    console.log('Filtros POS:', filters);
  }

  onAddProduct() {
    console.log('Producto agregado al carrito');
  }

  onSubmitSale() {
    console.log('Registrando venta...');
  }
}
