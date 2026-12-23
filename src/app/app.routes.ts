import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'pointOfSale', pathMatch: 'full' },
  {
    path: 'pointOfSale',
    loadComponent: () =>
      import('./features/pointOfSales/point-of-sales-page/point-of-sales-page').then(m => m.PointOfSalesPage)
  },
  {
    path: 'productos',
    loadComponent: () =>
      import('./features/products/products-page/products-page').then(m => m.ProductsPage)
  },
  {
    path: 'managementDashboard',
    loadComponent: () =>
      import('./features/managementDashboard/dashboard-page/dashboard-page').then(m => m.DashboardPage)
  }
];
