import { Component } from '@angular/core';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header';
import { ReportTable } from '../report-table/report-table';
import { SalesBarChart } from '../sales-bar-chart/sales-bar-chart';
import { TopProductsCard } from '../top-products-card/top-products-card';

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
export class DashboardPage {}
