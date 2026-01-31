import { Component, inject, signal, OnInit } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { interval } from 'rxjs';
import { Product, ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-home',
  imports: [RouterLink, CurrencyPipe],
  templateUrl: './home.html',
  styleUrls: ['./home.css'],
})
export class Home implements OnInit {
  private productService = inject(ProductService);
  cartService = inject(CartService);

  products = signal<Product[]>([]);

  images = [
    'assets/imgs/slide1.jpg',
    'assets/imgs/slide2.jpg',
    'assets/imgs/slide3.jpg',
    'assets/imgs/slide4.jpg',
  ];

  currentIndex = signal(0);
  about_img = 'assets/imgs/about-us.jpg';

  constructor() {
    this.productService.getProducts(4).subscribe(res => {
      this.products.set(res);
    });

    interval(3000)
      .pipe(takeUntilDestroyed())
      .subscribe(() => this.next());
  }

  ngOnInit() {}

  next() {
    this.currentIndex.update(index => (index + 1) % this.images.length);
  }

  prev() {
    this.currentIndex.update(index => (index - 1 + this.images.length) % this.images.length);
  }

  addToCart(product: Product) {
    this.cartService.addToCart(product);
  }
}
