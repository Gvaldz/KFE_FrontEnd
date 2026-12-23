import { Component, OnInit, inject, signal } from '@angular/core';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header';
import { ProductFilterBarComponent } from '../../../shared/components/product-filter-bar/product-filter-bar';
import { ProductRow } from '../product-row/product-row';
import { ProductFormModal } from '../product-form-modal/product-form-modal';
import { Product } from '../../../core/models/product.model';
import { ProductService } from '../../../core/services/product-service';

@Component({
  selector: 'app-products-page',
  standalone: true,
  imports: [
    PageHeaderComponent,
    ProductFilterBarComponent,
    ProductRow,
    ProductFormModal,
  ],
  templateUrl: './products-page.html',
})
export class ProductsPage implements OnInit {
  private productService = inject(ProductService);

  products = signal<Product[]>([]);
  filteredProducts = signal<Product[]>([]);
  currentFilter = { search: '', categoryId: null as number | null };

  isModalOpen = signal(false);
  isEditMode = signal(false);
  selectedProduct = signal<Product | null>(null);

  ngOnInit() {
    this.loadProducts();
  }

  loadProducts() {
    this.productService.getAll().subscribe({
      next: (data) => {
        this.products.set(data ?? []);
        this.applyFilters();
      },
      error: (err) => console.error('Error al cargar productos:', err),
    });
  }

  onFilterChange(filters: { search: string; categoryId: number | null }) {
    this.currentFilter = filters;
    this.applyFilters();
  }

  private applyFilters() {
    const filtered = this.products().filter((p) => {
      const matchesSearch = p.Name.toLowerCase().includes(this.currentFilter.search);
      const matchesCategory =
        this.currentFilter.categoryId === null || p.CategoryID === this.currentFilter.categoryId;
      return matchesSearch && matchesCategory;
    });
    this.filteredProducts.set(filtered);
  }

  openCreateModal() {
    this.isEditMode.set(false);
    this.selectedProduct.set(null);
    this.isModalOpen.set(true);
  }

  openEditModal(product: Product) {
    this.isEditMode.set(true);
    this.selectedProduct.set(product);
    this.isModalOpen.set(true);
  }

  closeModal() {
    this.isModalOpen.set(false);
  }

  onSaveProduct(formData: FormData) {
    const selected = this.selectedProduct();
    const request$ =
      this.isEditMode() && selected
        ? this.productService.update(selected.ID, formData)
        : this.productService.create(formData);

    request$.subscribe({
      next: () => {
        this.closeModal();
        this.loadProducts();
      },
      error: (err) => console.error('Error al guardar producto:', err),
    });
  }

  onDeleteProduct(product: Product) {
    if (!confirm(`¿Seguro que deseas eliminar "${product.Name}"?`)) return;

    this.productService.delete(product.ID).subscribe({
      next: () => this.loadProducts(),
      error: (err) => console.error('Error al eliminar producto:', err),
    });
  }
}
