import { AfterViewInit, Component, OnDestroy, OnInit, signal, DestroyRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormControl } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ProductService } from '../services/product.service';
import { catchError, concatMap, debounceTime, distinctUntilChanged, filter, from, map, mergeMap, Observable, of, retry, Subscription, switchMap } from 'rxjs';
import { APIResponse, Product, TransformedProduct } from '../interface/APIResponse'; 
import { PaginatorState } from 'primeng/paginator';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.scss'],
})
export class ProductComponent implements OnInit, AfterViewInit, OnDestroy {
  productList = signal<Product[]>([]);
  first: number = 0;

  rows: number = 10;
  selectCategory: string = '';
  categories = signal<string[]>([]);
  searchProductPrice: number | null = null;
  filteredProducts = signal<any[]>([]);
  searchInput = new FormControl('');
  constructor(
    private productService: ProductService,
    private destroyRef: DestroyRef
  ) {}

  ngOnInit(): void {
    this.getProduct();
    // initialize live search subscription
    this.searchInput.valueChanges.pipe(
      debounceTime(300),
      distinctUntilChanged(),
      filter((term: any) => term !== null && term !== undefined && term !== ''),
      switchMap((term: any) => this.productService.searchProducts(term)),
      takeUntilDestroyed(this.destroyRef)
    ).subscribe(results => {
      this.filteredProducts.set(results || []);
    });
  }

  getProduct() {
    this.productService.getProducts().pipe(
      map((response: APIResponse) => {
        if(response && Array.isArray(response.products)) {
          const transformedProducts: TransformedProduct[] = response.products.map((p: Product) => ({
            title: p.title,
            price: p.price,
            description: p.description,
            thumbnail: p.thumbnail,
            category: p.category
          }));
          return transformedProducts;
        } else {
          console.log('No products found in the response.');
          return;
        }
      })
    ).pipe(takeUntilDestroyed(this.destroyRef)).subscribe((data : TransformedProduct[] | undefined) => {
      if(data) {
        this.productList.set(data);
        const catSet = Array.from(new Set(this.productList().map((product) => product.category)));
        this.categories.set(catSet);
        console.log('Categories:', this.categories());
        this.filteredProducts.set(this.productList());
      }
    });
  }

  onResetProductName() {
    this.filteredProducts.set(this.productList());
  }

  getProductMerge() {
    this.productService.getProducts().pipe(
      mergeMap((users: any) => 
        users.products.map((products: any) => {
          this.productList.update(list => { list.push(products); return list; });
          this.filteredProducts.set(this.productList());
          console.log(JSON.stringify(this.productList()));
        }
      ))
    ).subscribe((data) => {
      console.log(data);
    })
  }

  getProdcts() {
    this.productService.getProducts()
    .pipe(
      retry(2),
      catchError((error: any) => { 
        console.log(error);
        return error;
      }),
      concatMap((data: any) => {
        console.log('All Products:', data.products);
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
    // kept for compatibility; search is handled by valueChanges subscription
  }

  getPostsAndRecData() {
    this.productService.getReciprAndPostData().subscribe({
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
  }

  ngOnDestroy(): void {
    console.log('ngOnDestroy: Cleaning Up');
  }

  onSearchByProductPrice(onSearchProduct: any) {
    let priceText = this.searchProductPrice;
    if(priceText) {
      this.filteredProducts.set(this.productList());
    } else {
      this.filteredProducts.set(this.productList().filter(
        (product) => {
          const price = priceText === null || product.price === priceText;
          return price;
        } 
      ));
    }
  }

  onSearchProductName() {
    const text = (this.searchInput.value as string | null)?.trim().toLowerCase() || '';
    const priceText = this.searchProductPrice;
    const selectedCat = this.selectCategory;
    if(!this.selectCategory) {
      console.log('select category');
    } else {
      this.filteredProducts.set(this.productList().filter(product => {
        const matchesName = !text || product.title.toLowerCase().includes(text);
        const priceMatch = priceText === null || priceText === undefined || 
        Math.abs(Number(product.price) - Number(priceText)) < 0.001;
        const matchesCategory = !selectedCat || product.category === selectedCat;
        return matchesName && priceMatch && matchesCategory;
      }));
    }
  }

  onPageChange(event: PaginatorState) {
    this.first = event.first ?? 0;
    this.rows = event.rows ?? 10;
  }
  onEditProductName(product: any, index: number) {
    console.log(product);
  }
  onDeleteProductName(product: any, index: number) {
    console.log(product);
  }
}
