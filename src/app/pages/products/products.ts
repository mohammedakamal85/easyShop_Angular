import { Component, inject, signal, OnInit } from '@angular/core';
import { ProductService, Product } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-products',
  imports: [CurrencyPipe],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products implements OnInit {
  private productService = inject(ProductService);
  cartService = inject(CartService);

  products = signal<Product[]>([]);
  isLoading = signal(true);

  ngOnInit() {
    this.productService.getProducts(20).subscribe({
      next: (data) => {
        this.products.set(data);
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error(err);
        this.isLoading.set(false);
      }
    });
  }

  addToCart(product: Product) {
    this.cartService.addToCart(product);
  }
}
