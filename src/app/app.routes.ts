import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Products } from './pages/products/products';
import { Cart } from './pages/cart/cart';
import { Login } from './pages/login/login';
import { Profile } from './pages/profile/profile';

export const routes: Routes = [
    { path: 'home', component: Home },
    { path: 'products', component: Products },
    { path: 'cart', component: Cart },
    { path: 'login', component: Login },
    { path: 'profile', component: Profile },
    { path: '', redirectTo: 'home', pathMatch: 'full' },
    { path: '**', redirectTo: 'home' },
];
