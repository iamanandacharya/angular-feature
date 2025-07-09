import { NgModule } from '@angular/core';
import { BrowserModule, provideClientHydration, withEventReplay } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { CartService } from './services/cart.service';
import { StoreModule } from '@ngrx/store';
import { cartReducer } from './ngrx-store/cart.reducer';
import { HTTP_INTERCEPTORS, HttpClient, provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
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
import { AuthModule } from '@auth0/auth0-angular';
// import { InputTextModule } from 'primeng/inputtext';
const redirect_uri = `${'interview-demo-2'}://dev-2vcv1r8gwckl8eqi.us.auth0.com/capacitor/${'interview-demo-2'}/callback`;
import { MenubarModule } from 'primeng/menubar';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
// import { providePrimeNG } from 'primeng/config';
// import lara from '@primeng/themes/lara';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
    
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
    AuthModule.forRoot({
      domain: 'YOUR_AUTH0_DOMAIN',
      clientId: 'YOUR_AUTH0_CLIENT_ID',
      authorizationParams: {
        redirect_uri
       }
    }),
    // InputTextModule,
    // ButtonModule
    // StoreDevtoolsModule.instrument({
    //   maxAge: 25,
    //   logOnly: environment.production,
    // }),
    BrowserAnimationsModule,
    MenubarModule
  ],
  providers: [
    CartService,
    ProductService,
    provideHttpClient(),
    {
      provide: HTTP_INTERCEPTORS,
      useClass: AuthInterceptorService,
      multi: true // You can have multiple interceptors
    },
    // provideAnimationsAsync(),
    // providePrimeNG({
    //     theme: {
    //         preset: lara
    //     }
    // }),
    // provideClientHydration(withEventReplay())
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
