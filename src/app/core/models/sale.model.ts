import { Product } from './product.model';

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface CreateSaleItem {
  ProductID: number;
  Quantity: number;
}

export interface ProductReportItem {
  ProductID: number;
  Name: string;
  Category: string;
  ImageURL: string;
  Units: number;
  Revenue: number;
}

export interface SalesReport {
  From: string;
  To: string;
  TotalUnits: number;
  TotalRevenue: number;
  Products: ProductReportItem[];
  TopProducts?: ProductReportItem[];
}
