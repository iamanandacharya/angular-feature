import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormGroup, FormControl, Validators } from '@angular/forms';

import { Store } from '@ngrx/store';
import { addToCart, removeToCart, clearCart, placeOrder, updateCart } from '../ngrx-store/cart.action';
import { CartItem } from "../ngrx-store/cart.interface";

import { selectCartItems, calculateTotal, selectLoading, selectError } from '../ngrx-store/cart.selector';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { placeOrderFailure, placeOrderSuccess } from '../ngrx-store/cart.action';
import { Route, Router } from '@angular/router';
@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit {
  public cartItems$: Observable<CartItem[]>;
  total$: Observable<number>;
  loading$: Observable<boolean>;
  error$: Observable<string | null>;
  
  prodctArray: any[] = []; 
  newProductArray: any[] = [];

  public taskForm!: FormGroup;
  public taskList: any[] = [];
  number1: number = 0;
  number2: number = 0;

  result: number = 0;
  constructor(private store: Store, private http: HttpClient, private route: Router) {
    this.cartItems$ = this.store.select(selectCartItems);
    this.total$ = this.store.select(calculateTotal);
    this.loading$ = this.store.select(selectLoading);
    this.error$ = this.store.select(selectError);

    this.taskForm = new FormGroup({
      // define your form controls here
      task: new FormControl('', [Validators.required, Validators.minLength(3)]),
      description: new FormControl('', [Validators.required, Validators.minLength(3)]),
      priority: new FormControl('', [Validators.required, Validators.minLength(3)])
    })
  }

  gotoJSCOde() {
    this.route.navigate(['js-coding']);

  }

  ngOnInit() {
    this.prodctArray = ['eime', 'ealent', 'eake', 'tat'];
    this.takeArrayString();
  }
  // take one char from items
  // check the common char in each string
  // put in the array if they are same
  takeArrayString() {
    // for( let item of this.prodctArray) {
    //   let commonChar = item;
    //   console.log('firstEle ' + item.charAt(0));
    //   if(item.charAt(0) === item) {
    //     console.log(item);
    //     this.newProductArray.push(item)
    //   } else {
    //     console.log(item);
    //   }
    // }
    for(let i = 0 ; i <this.prodctArray.length; i++ ) {
      console.log(this.prodctArray[i].charAt(0))
      if(this.prodctArray[i].charAt(0)) {
        console.log(this.prodctArray[i].charAt(0))
        this.newProductArray.push(this.prodctArray[i].charAt(0))
      console.log(this.newProductArray)

      }

    }
    // this.prodctArray.forEach((elecment) => {
    //     console.log(elecment)

    // })
  }
  resetTask() {
    this.taskForm.reset();
  }
  createTask() {  
    console.log(this.taskForm.value);
    if(this.taskForm.valid) {
      console.log(this.taskForm.value);
      this.taskList.push(this.taskForm.value);
   
    }
    else {
      console.log('Invalid form');
    }
  }
  deleteTask(index: number) {
    this.taskList.splice(index, 1);
  }
  editTask(index: number) {
    console.log(this.taskList[index]);
    this.taskForm.patchValue(this.taskList[index]);
    this.taskList.splice(index, 1);
    this.taskList.push(this.taskForm.value);
  }
  addNumber(number1: number, number2: number) {
  this.result = Math.floor(number1 + number2); 
  }



  addItem() {
    const newItem: CartItem = { id: Date.now(), name: 'New Item', price: 10, quantity: 1 };
    this.store.dispatch(addToCart({ item: newItem }));
  }

  removeItem(itemId: number) {
    this.store.dispatch(removeToCart({ itemId }));
  }

  clearCart() {
    this.store.dispatch(clearCart());
  }

  placeOrder() {
    this.store.dispatch(placeOrder());
    this.http.post('YOUR_API_ENDPOINT', this.store.select((state: any) => state.cart.items)).subscribe({
      next: () => {
        this.store.dispatch(placeOrderSuccess());
        this.store.dispatch(clearCart()); //Clear cart after successful order
      },
      error: (error) => {
        this.store.dispatch(placeOrderFailure({ error: error.message }));
      }
    });
    this.store.dispatch(updateCart({total: 0}));
  }
  gotoProdcut() {
    this.route.navigate(['product']);
  }
  logout() {
    localStorage.clear();
    this.route.navigate(['login']);
  }
  lifeCycleDemo() {
    this.route.navigate(['life-cycle']);
    this.route.navigate(['/life-cycle'], { queryParams: { id: 101, name: 'Laptop' } });
  }
  // let navigationExtras: NavigationExtras = {
  //   state: {
  //     taskId: notification.notification.data.taskID
  //   }
  // };
  // this.router.navigate(['v1/message-thread'], navigationExtras);



}
