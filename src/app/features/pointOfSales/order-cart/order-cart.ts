import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-order-cart',
  standalone: true,
  templateUrl: './order-cart.html',
})
export class OrderCartComponent {
  @Output() submitSale = new EventEmitter<void>();
}
