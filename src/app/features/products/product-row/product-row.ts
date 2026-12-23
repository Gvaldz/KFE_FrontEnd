import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-product-row',
  standalone: true,
  templateUrl: './product-row.html',
})
export class ProductRow{
  @Output() edit = new EventEmitter<void>();
  @Output() delete = new EventEmitter<void>();
}
