import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { CartItem } from '../../../core/models/sale.model';

@Component({
  selector: 'app-order-cart',
  standalone: true,
  imports: [CurrencyPipe],
  templateUrl: './order-cart.html',
})
export class OrderCart {
  @Input() items: CartItem[] = [];
  @Input() isSubmitting = false;

  @Output() increment = new EventEmitter<number>();
  @Output() decrement = new EventEmitter<number>();
  @Output() remove = new EventEmitter<number>();
  @Output() submitSale = new EventEmitter<void>();

  get totalUnits(): number {
    return this.items.reduce((acc, item) => acc + item.quantity, 0);
  }

  get totalPrice(): number {
    return this.items.reduce((acc, item) => acc + item.product.Price * item.quantity, 0);
  }
}

