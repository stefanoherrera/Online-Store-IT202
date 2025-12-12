import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../product.service';

@Component({
  selector: 'app-review',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './review.component.html',
  styleUrl: './review.component.css'
})
export class ReviewComponent implements OnInit {
  product: any = null;
  orderSubmitted = false;
  loading = false;

  constructor(private productService: ProductService) {}

  ngOnInit() {
    this.productService.getSelectedProduct().subscribe((data: any) => {
      this.product = data;
    });
  }

  submitOrder() {
    if (!this.product) return;
    
    this.loading = true;
    this.productService.submitOrder(this.product).subscribe({
      next: (response) => {
        this.orderSubmitted = true;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error submitting order:', error);
        this.loading = false;
      }
    });
  }
}
