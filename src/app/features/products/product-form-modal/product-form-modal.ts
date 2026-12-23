import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-product-form-modal',
  standalone: true,
  templateUrl: './product-form-modal.html',
})
export class ProductFormModal {
  @Input() isEditMode = false;
  @Output() close = new EventEmitter<void>();
  @Output() save = new EventEmitter<void>();
}
