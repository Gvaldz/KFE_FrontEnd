import { Component, OnInit, inject, signal } from '@angular/core';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header';
import { ProductFilterBarComponent } from '../../../shared/components/product-filter-bar/product-filter-bar';
import { ProductCard } from '../product-card/product-card';
import { OrderCart } from '../order-cart/order-cart';
import { Product } from '../../../core/models/product.model';
import { CartItem } from '../../../core/models/sale.model';
import { ProductService } from '../../../core/services/product-service';
import { SaleService } from '../../../core/services/sale-service';

@Component({
  selector: 'app-pos-page',
  standalone: true,
  imports: [
    PageHeaderComponent,
    ProductFilterBarComponent,
    ProductCard,
    OrderCart,
  ],
  templateUrl: './point-of-sales-page.html',
})
export class PointOfSalesPage implements OnInit {
  private productService = inject(ProductService);
  private saleService = inject(SaleService);

  products = signal<Product[]>([]);
  filteredProducts = signal<Product[]>([]);
  cart = signal<CartItem[]>([]);
  isSubmitting = signal(false);

  ngOnInit() {
    this.loadProducts();
  }

  loadProducts() {
    this.productService.getAll().subscribe({
      next: (data) => {
        const list = data ?? [];
        this.products.set(list);
        this.filteredProducts.set(list);
      },
      error: (err) => console.error('Error al cargar productos:', err),
    });
  }

  onFilterChange(filters: { search: string; categoryId: number | null }) {
    const filtered = this.products().filter((p) => {
      const matchesSearch = p.Name.toLowerCase().includes(filters.search);
      const matchesCategory = filters.categoryId === null || p.CategoryID === filters.categoryId;
      return matchesSearch && matchesCategory;
    });
    this.filteredProducts.set(filtered);
  }

  onAddProduct(product: Product) {
    this.cart.update((items) => {
      const existing = items.find((i) => i.product.ID === product.ID);
      if (existing) {
        return items.map((i) =>
          i.product.ID === product.ID ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...items, { product, quantity: 1 }];
    });
  }

  onIncrement(productId: number) {
    this.cart.update((items) =>
      items.map((i) => (i.product.ID === productId ? { ...i, quantity: i.quantity + 1 } : i))
    );
  }

  onDecrement(productId: number) {
    this.cart.update((items) => {
      const item = items.find((i) => i.product.ID === productId);
      if (!item) return items;
      if (item.quantity > 1) {
        return items.map((i) =>
          i.product.ID === productId ? { ...i, quantity: i.quantity - 1 } : i
        );
      }
      return items.filter((i) => i.product.ID !== productId);
    });
  }

  onSubmitSale() {
    if (this.cart().length === 0) return;
    this.isSubmitting.set(true);

    const payload = this.cart().map((item) => ({
      ProductID: item.product.ID,
      Quantity: item.quantity,
    }));

    this.saleService.createSale(payload).subscribe({
      next: () => {
        this.cart.set([]);
        this.isSubmitting.set(false);
        alert('Venta registrada correctamente');
      },
      error: (err) => {
        console.error('Error al registrar venta:', err);
        this.isSubmitting.set(false);
        alert('No se pudo registrar la venta');
      },
    });
  }
}
