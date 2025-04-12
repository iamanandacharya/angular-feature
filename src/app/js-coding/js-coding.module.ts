import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { JsCodingComponent } from './js-coding.component';
import { RouterModule, Routes } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

const routes: Routes = [
  {
    path: '',
    component: JsCodingComponent
  }
]

@NgModule({
  declarations: [JsCodingComponent],
  imports: [
    CommonModule,
    RouterModule.forChild(routes),
    FormsModule,
    ReactiveFormsModule
  ], exports: [RouterModule]
})
export class JsCodingModule { }
