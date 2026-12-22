import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-product-card',
  standalone: true,
  templateUrl: './product-card.html',
})
export class ProductCardComponent {
  @Output() add = new EventEmitter<void>();
}
