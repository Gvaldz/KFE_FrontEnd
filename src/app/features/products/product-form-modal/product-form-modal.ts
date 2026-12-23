import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Product } from '../../../core/models/product.model';

@Component({
  selector: 'app-product-form-modal',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './product-form-modal.html',
})
export class ProductFormModal implements OnInit {
  @Input() isEditMode = false;
  @Input() product: Product | null = null;
  @Output() close = new EventEmitter<void>();
  @Output() save = new EventEmitter<FormData>();

  name = '';
  description = '';
  price: number | null = null;
  categoryId = 1;
  selectedFile: File | null = null;

  ngOnInit() {
    if (this.isEditMode && this.product) {
      this.name = this.product.Name;
      this.description = this.product.Description;
      this.price = this.product.Price;
      this.categoryId = this.product.CategoryID;
    }
  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.selectedFile = input.files[0];
    }
  }

  onSubmit() {
    if (!this.name.trim() || this.price === null || this.price <= 0) return;

    const formData = new FormData();
    formData.append('name', this.name.trim());
    formData.append('description', this.description.trim());
    formData.append('price', String(this.price));
    formData.append('category_id', String(this.categoryId));
    if (this.selectedFile) {
      formData.append('image', this.selectedFile);
    }

    this.save.emit(formData);
  }
}
