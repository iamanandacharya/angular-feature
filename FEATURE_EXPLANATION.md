# Implementation Explanation

This document explains the Angular code changes in detail and why they were made. It covers the product component refactor, the RxJS autocomplete search implementation, memory leak protection, and the modern JWT HTTP interceptor.

---

## 1. ProductComponent Refactor (`src/app/product/product.component.ts`)

### What changed
- Converted the component to `standalone: true`.
- Added `CommonModule`, `FormsModule`, and `ReactiveFormsModule` to `imports`.
- Replaced local array state properties with Angular `signal()` state.
- Added a live autocomplete search stream using `FormControl.valueChanges`.
- Updated the template to access signal values with `filteredProducts()`.
- Used `takeUntilDestroyed(this.destroyRef)` to automatically clean up subscriptions.

### Why this is better
- Standalone components are the current Angular modern pattern.
- Signals are the recommended local reactive state primitive in Angular 20.
- `valueChanges` plus RxJS operators gives clean autocomplete behavior without manual event handlers.
- `takeUntilDestroyed()` prevents memory leaks from active observable subscriptions.

### Detailed code explanation

#### Standalone component configuration
```ts
@Component({
  selector: 'app-product',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.scss'],
})
```
- This makes the component self-contained and reusable without an NgModule wrapper.
- It keeps template dependencies explicit.

#### Reactive signal state
```ts
productList = signal<Product[]>([]);
categories = signal<string[]>([]);
filteredProducts = signal<any[]>([]);
searchInput = new FormControl('');
```
- `signal(...)` creates reactive state containers.
- Signals hold the current value and notify consumers when that value changes.
- `searchInput` is a `FormControl` bound to the search textbox.

#### Why signals require `()` in templates
```html
<ul *ngIf="filteredProducts().length" class="list-group">
  <li *ngFor="let product of filteredProducts(); let i = index">
```
- `filteredProducts` is the signal object.
- `filteredProducts()` reads the current array value from the signal.
- The function call also registers the template as a dependent.
- When the signal updates, Angular automatically refreshes the view.

If the template used `filteredProducts` without `()`, it would not read the signal value correctly.

#### Loading products and building category data
```ts
this.productService.getProducts().pipe(
  map((response: APIResponse) => {
    if (response && Array.isArray(response.products)) {
      return response.products.map((p: Product) => ({
        title: p.title,
        price: p.price,
        description: p.description,
        thumbnail: p.thumbnail,
        category: p.category,
      }));
    }
    console.log('No products found in the response.');
    return;
  }),
  takeUntilDestroyed(this.destroyRef)
).subscribe((data) => {
  if (data) {
    this.productList.set(data);
    const categories = Array.from(new Set(this.productList().map((p) => p.category)));
    this.categories.set(categories);
    this.filteredProducts.set(this.productList());
  }
});
```
- The raw API response is mapped into a clean product shape.
- The component state is initialized with the product list and category list.
- `filteredProducts` is seeded with the full product list so search results render immediately.
- The subscription is cleaned up automatically using `takeUntilDestroyed()`.

#### Live autocomplete search stream
```ts
this.searchInput.valueChanges.pipe(
  debounceTime(300),
  distinctUntilChanged(),
  filter((term: any) => term !== null && term !== undefined && term !== ''),
  switchMap((term: any) => this.productService.searchProducts(term)),
  takeUntilDestroyed(this.destroyRef)
).subscribe((results) => {
  this.filteredProducts.set(results || []);
});
```
- `valueChanges` emits every time the search input changes.
- `debounceTime(300)` waits 300ms after typing stops before sending the request.
- `distinctUntilChanged()` ignores repeated identical values.
- `filter(...)` blocks empty or invalid search terms.
- `switchMap(...)` cancels previously pending requests when a new search begins.
- The latest results are written into `filteredProducts`.

Example: typing "ca" quickly results in only one API request for "ca" instead of separate requests for "c" and "ca".

#### Search input template
```html
<input [formControl]="searchInput" placeholder="Search Product Name" class="form-control" type="text" aria-label="Search Product Name">
```
- This binds the input to the reactive form control.
- The component code reacts to input changes automatically.
- No manual `(input)` or `(keyup)` event handling is required.

#### Search result rendering
```html
<ul *ngIf="filteredProducts().length" class="list-group">
  <li *ngFor="let product of filteredProducts(); let i = index" class="list-group-item d-flex justify-content-between align-items-center">
    {{ product.title }} - {{ product.price | currency }} - {{ product.category }}
  </li>
</ul>
```
- `filteredProducts()` provides the current search result array.
- The list only renders when there are items to show.
- This keeps the UI synchronized with the signal state.

---

## 2. Memory Leak Fix

### Key code
```ts
.takeUntilDestroyed(this.destroyRef)
```
- Used on both the initial product load stream and the autocomplete stream.
- Automatically completes the observable when the component is destroyed.
- Prevents updates from firing after the component is removed.

### Why it matters
- Without cleanup, RxJS streams may continue emitting even after the component is gone.
- This can cause memory usage to grow and trigger runtime errors.
- `takeUntilDestroyed()` is the recommended Angular pattern for safe subscription cleanup.

---

## 3. JWT Auth Interceptor (`src/app/interceptors/auth.interceptor.ts`)

### What changed
- Added a modern functional interceptor using `HttpInterceptorFn`.
- Used `inject(AuthService)` to resolve the auth service.
- Added the `Authorization: Bearer <token>` header to outgoing requests.
- Detected `401 Unauthorized` responses and attempted token refresh.
- Queued requests while refresh was in progress.
- Retried requests automatically after refresh succeeded.

### Detailed code explanation

#### Functional DI
```ts
const authService = inject(AuthService);
```
- Functional interceptors use `inject(...)` instead of constructor injection.
- This is the modern Angular way for stateless provider functions.

#### Attaching the token
```ts
const token = authService.getToken();
const authReq = token ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } }) : req;
```
- The request is cloned because HTTP requests are immutable.
- The token header is only added when a token is present.

#### Refresh logic on 401
```ts
if (err instanceof HttpErrorResponse && err.status === 401 && !req.url.includes('/refresh')) {
  if (!isRefreshing) {
    isRefreshing = true;
    refreshTokenSubject.next(null);
    return authService.refreshToken().pipe(
      switchMap(({ token: newToken }) => {
        isRefreshing = false;
        refreshTokenSubject.next(newToken);
        const retryReq = req.clone({ setHeaders: { Authorization: `Bearer ${newToken}` } });
        return next(retryReq);
      }),
      catchError((innerErr) => {
        isRefreshing = false;
        authService.logout();
        return throwError(() => innerErr);
      })
    );
  } else {
    return refreshTokenSubject.pipe(
      filter((t) => t !== null),
      take(1),
      switchMap((t) => {
        const retryReq = req.clone({ setHeaders: { Authorization: `Bearer ${t}` } });
        return next(retryReq);
      })
    );
  }
}
```
- Only refreshes when the response status is `401` and the request is not already a refresh call.
- `isRefreshing` prevents multiple refresh attempts at the same time.
- `refreshTokenSubject` shares the new token with any requests waiting for refresh.
- Waiting requests retry after the token becomes available.

Example: If 3 requests fail with `401` concurrently, only one refresh call is made and all three retry with the refreshed token.

---

## 4. App Module Registration (`src/app/app.module.ts`)

### What changed
- Registered the interceptor using `provideHttpClient(withInterceptors([authInterceptor]))`.

### Code
```ts
providers: [
  CartService,
  ProductService,
  provideHttpClient(withInterceptors([authInterceptor])),
],
```
- This is the modern Angular provider pattern for HTTP interceptors.
- It keeps HTTP client and interceptor configuration together.

---

## 5. Why this solves the challenge
- The product component now uses signals and standalone component patterns for modern Angular development.
- Search autocomplete is implemented with RxJS operators to avoid API spam and cancel stale requests.
- The component is protected from memory leaks by automatic subscription cleanup.
- The auth interceptor attaches JWT tokens and silently refreshes them on `401`, retrying failed requests.

---

## 6. Where to look
- `src/app/product/product.component.ts` � component refactor and autocomplete implementation.
- `src/app/product/product.component.html` � template bindings for the reactive search and signal rendering.
- `src/app/interceptors/auth.interceptor.ts` � modern functional JWT interceptor.
- `src/app/app.module.ts` � HTTP interceptor registration.

If you want, I can also add a second document comparing the previous implementation with this modern refactor.
distinctUntilChanged