import { Component, Input } from '@angular/core';
import { ProductReportItem } from '../../../core/models/sale.model';

@Component({
  selector: 'app-sales-bar-chart',
  standalone: true,
  templateUrl: './sales-bar-chart.html',
})
export class SalesBarChart {
  @Input() products: ProductReportItem[] = [];

  get maxUnits(): number {
    if (this.products.length === 0) return 1;
    return Math.max(...this.products.map((p) => p.Units), 1);
  }

  getBarWidth(units: number): string {
    return `${(units / this.maxUnits) * 100}%`;
  }
}
