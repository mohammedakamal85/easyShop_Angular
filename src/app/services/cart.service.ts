import { Injectable, signal, computed } from '@angular/core';
import { Product } from './product.service';

export interface CartItem extends Product {
  quantity: number;
}

@Injectable({
  providedIn: 'root'
})
export class CartService {
  cartItems = signal<CartItem[]>([]);
  checkoutMessage = signal<string>('');
  addedProducts = signal<Set<number>>(new Set());

  totalPrice = computed(() => {
    return this.cartItems().reduce((acc, item) => acc + (item.price * item.quantity), 0);
  });

  itemCount = computed(() => {
    return this.cartItems().reduce((acc, item) => acc + item.quantity, 0);
  });

  addToCart(product: Product) {
    this.cartItems.update(items => {
      const existing = items.find(item => item.id === product.id);
      if (existing) {
        return items.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...items, { ...product, quantity: 1 }];
    });
    
    this.addedProducts.update(set => {
      const newSet = new Set(set);
      newSet.add(product.id);
      return newSet;
    });
  }

  removeFromCart(productId: number) {
    this.cartItems.update(items => items.filter(item => item.id !== productId));
  }

  updateQuantity(productId: number, quantity: number) {
    if (quantity <= 0) {
      this.removeFromCart(productId);
      return;
    }
    
    this.cartItems.update(items => 
      items.map(item => 
        item.id === productId ? { ...item, quantity } : item
      )
    );
  }

  checkout() {
    this.checkoutMessage.set('Your products are on the way! 🎁');
    setTimeout(() => this.checkoutMessage.set(''), 5000);
  }

  isProductAdded(productId: number): boolean {
    return this.addedProducts().has(productId);
  }
}
