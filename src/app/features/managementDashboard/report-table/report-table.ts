import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SalesReport } from '../../../core/models/sale.model';

@Component({
  selector: 'app-report-table',
  standalone: true,
  imports: [CurrencyPipe, FormsModule],
  templateUrl: './report-table.html',
})
export class ReportTable {
  @Input() report: SalesReport | null = null;
  @Input() from = '';
  @Input() to = '';
  @Output() dateRangeChange = new EventEmitter<{ from: string; to: string }>();

  onDateChange() {
    if (this.from && this.to) {
      this.dateRangeChange.emit({ from: this.from, to: this.to });
    }
  }
}
