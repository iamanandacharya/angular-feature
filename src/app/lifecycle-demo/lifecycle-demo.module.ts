import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { LifecycleDemoComponent } from './lifecycle-demo.component';
import { FormsModule } from '@angular/forms';
import { HighlightDirective } from '../directives/highlight.directive';

const route: Routes   = [{
  path: '',
  component: LifecycleDemoComponent
}]

@NgModule({
  declarations: [LifecycleDemoComponent],
  imports: [
    CommonModule,
    CommonModule,
    FormsModule,
    RouterModule.forChild(route)
  ], exports: []
})
export class LifecycleDemoModule { }
