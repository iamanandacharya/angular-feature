import { AfterViewInit, Component, OnDestroy, OnInit } from '@angular/core';
import { ProductService } from '../services/product.service';
import { catchError, concatMap, debounceTime, distinctUntilChanged, filter, from, map, mergeMap, Observable, of, retry, Subscription, switchMap } from 'rxjs';
import { FormControl } from '@angular/forms';

@Component({
  selector: 'app-product',
  standalone: false,
  templateUrl: './product.component.html',
  styleUrl: './product.component.scss'
})
export class ProductComponent implements OnInit, AfterViewInit, OnDestroy {
  productList: any[] = [];
  searchInput = new FormControl('');
  searchResults$: Observable<any> = of<any>([]);
  subscription!: Subscription; // To store subscription and clean up
  constructor(
    private productService: ProductService
  ) {}

  ngOnInit(): void {
    this.getProdcts();
    this.getProductMerge();
  }
  getProductMerge() {
    this.productService.getProducts().pipe(
      //Handles multiple observables concurrently
      mergeMap((users: any) => 
        users.products.map((products: any) => {
        this.productList.push(products);
        console.log(JSON.stringify(this.productList));
      }
    ))
    ).subscribe((data) => {
      console.log(data);
    })
  }
  getProdcts() {
    this.productService.getProducts()
    .pipe(
      retry(2), // retry a failed request up to 2 times
      catchError((error: any) => { 
        console.log(error);
        return error; // return the error to the component
      }),
      // Ensures inner observables execute sequentially
    concatMap((data: any) => {
      console.log('All Products:', data.products);

      // using mergemap to fetch product details in prallel
      return from(data.products).pipe(
        concatMap((product: any) => {
          return this.productService.getProdcutById(product.id)
        })
      )
     }) 
    )
    .subscribe((data) => {
      console.log('data' , data);
    }) 
  }
  searchProduct(searchTerm: string): void {
    this.searchResults$ = this.searchInput.valueChanges.pipe(
      debounceTime(500), // Wait for user to stop typing (500ms delay)
      distinctUntilChanged(), // Ignore duplicate consecutive search terms
      //Cancels previous Observable when a new one comes
      switchMap(term => this.productService.searchProducts(searchTerm)) // Cancel old API calls, take the latest one
    ) }

    getPostsAndRecData() {
      // Parallel API Calls using forkJoin
      this.subscription = this.productService.getReciprAndPostData().subscribe(
        {
          next: (data) => {
            if(data) {
              console.log('posts' + JSON.stringify(data.posts));
              console.log('recipe' + JSON.stringify(data.recipe));
            }
        },
        error: (eror) => {
          console.log('eror' + eror);
        },
        complete: () => console.log('All API calls completed')
        
      })
    }
    ngAfterViewInit() {
      console.log('ngAfterViewInit: View Initialized');
      // You can manipulate DOM here if required
    }
    ngOnDestroy(): void {
      this.subscription.unsubscribe();
      console.log('ngOnDestroy: Cleaning Up');
    }
}
