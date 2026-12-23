import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CreateSaleItem, SalesReport } from '../models/sale.model';

@Injectable({ providedIn: 'root' })
export class SaleService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:8080/sales';

  createSale(items: CreateSaleItem[]): Observable<any> {
    return this.http.post(this.apiUrl, { items });
  }

  getReport(from: string, to: string): Observable<SalesReport> {
    const params = new HttpParams().set('from', from).set('to', to);
    return this.http.get<SalesReport>(`${this.apiUrl}/report`, { params });
  }
}
