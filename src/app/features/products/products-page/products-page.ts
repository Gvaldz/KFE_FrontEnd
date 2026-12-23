import { Component } from '@angular/core';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header';
import { ProductFilterBarComponent } from '../../../shared/components/product-filter-bar/product-filter-bar';
import { ProductRow } from '../product-row/product-row';
import { ProductFormModal } from '../product-form-modal/product-form-modal';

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
export class ProductsPage {
  isModalOpen = false;
  isEditMode = false;

  onFilterChange(filters: { search: string; categoryId: number | null }) {
    console.log('Filtros Productos:', filters);
  }

  openCreateModal() {
    this.isEditMode = false;
    this.isModalOpen = true;
  }

  openEditModal() {
    this.isEditMode = true;
    this.isModalOpen = true;
  }

  closeModal() {
    this.isModalOpen = false;
  }

  onSaveProduct() {
    console.log(this.isEditMode ? 'Editando producto...' : 'Creando producto...');
    this.isModalOpen = false;
  }

  onDeleteProduct() {
    console.log('Eliminar producto...');
  }
}
