import { AfterViewInit, Component, OnDestroy, OnInit } from '@angular/core';
import { ProductService } from '../services/product.service';
import { catchError, concatMap, debounceTime, distinctUntilChanged, filter, from, map, mergeMap, Observable, of, retry, Subscription, switchMap } from 'rxjs';
import { FormControl } from '@angular/forms';
import { APIResponse, Product, TransformedProduct } from '../interface/APIResponse'; 
import { PaginatorState } from 'primeng/paginator';

@Component({
  selector: 'app-product',
  standalone: false,
  templateUrl: './product.component.html',
  styleUrl: './product.component.scss',
})
export class ProductComponent implements OnInit, AfterViewInit, OnDestroy {
  productList: Product[] = [];
  searchProductText: string = '';
  first: number = 0;

  rows: number = 10;
  selectCategory: string = '';
  categories: string[] = [];  
  searchProductPrice: number | null = null;
  filteredProducts: any[] = [];
  searchInput = new FormControl('');
  searchResults: Subscription | undefined;
  subscription!: Subscription; // To store subscription and clean up
  constructor(
    private productService: ProductService
  ) {}

  ngOnInit(): void {
    // this.getProdcts();
    // this.getProductMerge();
    this.getProduct();
  }
  getProduct() {
    this.productService.getProducts().pipe(
      //  only get required fields from api using rxjs map before subscribe  which can reduce loads of data while fetching
      map((response: APIResponse) => {

        if(response && Array.isArray(response.products)) {
        // Transform each product in the array
        const transformedProducts: TransformedProduct[] = response.products.map((p: Product) => ({
          title: p.title,
          price: p.price,
          description: p.description, // Add more fields as needed (e.g., images, rating)
          thumbnail: p.thumbnail,
          category: p.category
          // Add other fields you want to include
        }));
        return transformedProducts; // Return the transformed array
      
        } else {
          console.log('No products found in the response.');
          return
        }
        
      })
    ).subscribe((data : TransformedProduct[] | undefined) => {
      if(data) {
        this.productList = data;

        // extract unique categories
        const catSet: any = new Set(this.productList.map((product) => product.category));
        this.categories = catSet
        console.log('Categories:', this.categories);
        this.filteredProducts = this.productList;        
      }
    });
        
    
    
  }

  onResetProductName() {
    this.filteredProducts = this.productList;
    // this.searchProductPrice = null;
    // this.searchProductText = '';
    // this.selectCategory = '';
  }
  getProductMerge() {
    this.productService.getProducts().pipe(
      //Handles multiple observables concurrently
      mergeMap((users: any) => 
        users.products.map((products: any) => {
        this.productList.push(products);
        this.filteredProducts = this.productList;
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
    this.searchResults = this.searchInput.valueChanges.pipe(
      debounceTime(500), // Wait for user to stop typing (500ms delay)
      distinctUntilChanged(), // Ignore duplicate consecutive search terms
      //Cancels previous Observable when a new one comes
      switchMap(term => this.productService.searchProducts(searchTerm)) // Cancel old API calls, take the latest one
    ).subscribe(results => {
      console.log('data' , results);
    }); }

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
    onSearchByProductPrice(onSearchProduct: any) {
      let priceText = this.searchProductPrice;
      if(priceText) {
        this.filteredProducts = this.productList;
      } else {
        this.filteredProducts = this.productList.filter(
          (product) => {
            const price =priceText === null || product.price === priceText;
            return price;
          } 
        )
      }
    }
    onSearchProductName() {
      const text = this.searchProductText?.trim().toLowerCase() || '';
      const priceText = this.searchProductPrice;
      const selectedCat = this.selectCategory;
      if(!this.selectCategory) {
        console.log('select category');
      } else {
        this.filteredProducts = this.productList.filter(product =>
        {
          product.category === this.selectCategory
        }
        )
        this.filteredProducts = this.productList.filter(product => {
          const matchesName = !text || product.title.toLowerCase().includes(text);
          const priceMatch = priceText === null || priceText === undefined || 
          Math.abs(Number(product.price) - Number(priceText)) < 0.001;
          const matchesCategory = !selectedCat || product.category === selectedCat;
          return matchesName && priceMatch && matchesCategory;
        });
      }
      
    }
    onPageChange(event: PaginatorState) {
      this.first = event.first ?? 0;
      this.rows = event.rows ?? 10;
  }
  onEditProductName(product: any, index: number) {
    console.log(product);
    // this.productService.editProduct(product).subscribe((data) => {
    //   console.log(data);
    // })
  }
  onDeleteProductName(product: any, index: number) {
    console.log(product);
    // this.productService.deleteProduct(product).subscribe((data) => {
    //   console.log(data);
    // })
  }
}
