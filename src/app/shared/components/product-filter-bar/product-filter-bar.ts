import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface CategoryFilter {
  id: number | null;
  label: string;
}

@Component({
  selector: 'app-product-filter-bar',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './product-filter-bar.html',
})
export class ProductFilterBarComponent {
  @Output() filterChange = new EventEmitter<{ search: string; categoryId: number | null }>();

  searchTerm = '';
  selectedCategoryId: number | null = null;

  categories: CategoryFilter[] = [
    { id: null, label: 'Todos' },
    { id: 1, label: 'Bebidas' },
    { id: 3, label: 'Postres' },
    { id: 2, label: 'Comida' },
  ];

  selectCategory(id: number | null) {
    this.selectedCategoryId = id;
    this.emitFilters();
  }

  emitFilters() {
    this.filterChange.emit({
      search: this.searchTerm.trim().toLowerCase(),
      categoryId: this.selectedCategoryId,
    });
  }
}
