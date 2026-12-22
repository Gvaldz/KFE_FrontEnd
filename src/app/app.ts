import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './shared/components/navbar/navbar';
import { ProductFilterBarComponent } from './shared/components/product-filter-bar/product-filter-bar';
import { PageHeaderComponent } from './shared/components/page-header/page-header';

@Component({
  imports: [RouterOutlet, Navbar, ProductFilterBarComponent, PageHeaderComponent],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('kfe-frontend');
}
