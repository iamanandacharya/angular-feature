import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { CartService } from './services/cart.service';
import { StoreModule } from '@ngrx/store';
import { cartReducer } from './ngrx-store/cart.reducer';
import { HTTP_INTERCEPTORS, HttpClient, provideHttpClient } from '@angular/common/http';
// import { environment } from '../environments/environment';
import { ProductComponent } from './product/product.component';
import { ProductService } from './services/product.service';
import { AuthInterceptorService } from './interceptors/auth-interceptor.service';
import { LifecycleDemoComponent } from './lifecycle-demo/lifecycle-demo.component';
import { HighlightDirective } from './directives/highlight.directive';
import { MyCustomPipe } from './my-custom.pipe';
import { ProductLitComponent } from './product-lit/product-lit.component';
import { DataChildComponent } from './product-lit/data-child/data-child.component';
import { JsCodingComponent } from './js-coding/js-coding.component';
// import { InputTextModule } from 'primeng/inputtext';

// import { ButtonModule } from 'primeng/button';
@NgModule({
  declarations: [
    AppComponent,
    HighlightDirective,
    ProductLitComponent,
    DataChildComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    StoreModule.forRoot({ cart: cartReducer }),
    // InputTextModule,
    // ButtonModule
    // StoreDevtoolsModule.instrument({
    //   maxAge: 25,
    //   logOnly: environment.production,
    // }),

  ],
  providers: [
    CartService,
    ProductService,
    provideHttpClient(),
    {
      provide: HTTP_INTERCEPTORS,
      useClass: AuthInterceptorService,
      multi: true // You can have multiple interceptors
    }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
