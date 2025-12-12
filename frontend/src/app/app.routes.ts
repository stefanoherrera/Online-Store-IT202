import { Routes } from '@angular/router';
import { ProductsComponent } from './products/products.component';
import { ReviewComponent } from './review/review.component';

export const routes: Routes = [
  { path: '', component: ProductsComponent },
  { path: 'review', component: ReviewComponent }
];
