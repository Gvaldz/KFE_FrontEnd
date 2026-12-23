import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header';
import { ReportTable } from '../report-table/report-table';
import { SalesBarChart } from '../sales-bar-chart/sales-bar-chart';
import { TopProductsCard } from '../top-products-card/top-products-card';
import { SalesReport } from '../../../core/models/sale.model';
import { SaleService } from '../../../core/services/sale-service';

@Component({
  selector: 'app-dashboard-page',
  standalone: true,
  imports: [
    PageHeaderComponent,
    ReportTable,
    SalesBarChart,
    TopProductsCard,
  ],
  templateUrl: './dashboard-page.html',
})
export class DashboardPage implements OnInit {
  private saleService = inject(SaleService);

  report = signal<SalesReport | null>(null);
  from = signal('2026-12-15');
  to = signal('2026-12-23');

  topProducts = computed(() => {
    const r = this.report();
    if (!r) return [];
    return r.TopProducts ?? r.Products.slice(0, 3);
  });

  ngOnInit() {
    this.loadReport(this.from(), this.to());
  }

  loadReport(from: string, to: string) {
    this.from.set(from);
    this.to.set(to);
    this.saleService.getReport(from, to).subscribe({
      next: (data) => this.report.set(data),
      error: (err) => console.error('Error al cargar reporte:', err),
    });
  }
}
