import { Injectable, signal } from '@angular/core';

export interface User {
  username: string;
  email: string;
  profilePicture: string;
  purchaseHistory: {
    date: string;
    product: string;
    amount: number;
  }[];
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUser = signal<User | null>(null);
  
  isLoggedIn = signal(false);
  user = this.currentUser.asReadonly();

  login(username: string, password: string): boolean {
    const fakeUser: User = {
      username: username,
      email: `${username.toLowerCase()}@easyshop.com`,
      profilePicture: 'https://ui-avatars.com/api/?name=' + encodeURIComponent(username) + '&background=ff4500&color=fff&size=200',
      purchaseHistory: [
        { date: '2026-01-15', product: 'Premium Headphones', amount: 299.99 },
        { date: '2026-01-10', product: 'Smart Watch', amount: 399.99 },
        { date: '2025-12-25', product: 'Laptop Stand', amount: 79.99 }
      ]
    };
    
    this.currentUser.set(fakeUser);
    this.isLoggedIn.set(true);
    return true;
  }

  logout() {
    this.currentUser.set(null);
    this.isLoggedIn.set(false);
  }
}
