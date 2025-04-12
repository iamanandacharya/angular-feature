import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductComponent } from './product.component';
import { RouterModule, Routes } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MyCustomPipe } from '../my-custom.pipe';
// import { ButtonModule } from 'primeng/button';
// import { PaginatorModule } from 'primeng/paginator';
const routes: Routes = [
  {
    path: '',
    component: ProductComponent
  }
]

@NgModule({
  declarations: [ProductComponent, MyCustomPipe],
  imports: [
    CommonModule,
    RouterModule.forChild(routes),
    FormsModule,
    ReactiveFormsModule,
    // ButtonModule,
    // PaginatorModule
  ],
  exports: [ProductComponent, MyCustomPipe]
})
export class ProductModule { }
