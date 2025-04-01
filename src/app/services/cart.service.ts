import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CartItem } from '../ngrx-store/cart.interface';
// import { CartItem } from './cart.state'; // Assuming CartItem is in cart.state.ts

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private apiUrl = 'https://fakestoreapi.com/products'; // Example API

  constructor(private http: HttpClient) {
    
   }
   getCartItems(): Observable<CartItem[]> {
    return this.http.get<CartItem[]>(this.apiUrl)
   }

   placeOrder(items: CartItem): Observable<any> {
    return this.http.post('https://fakestoreapi.com/carts', items);
   }
}
