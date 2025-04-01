import { Component } from '@angular/core';
import { EventEmitter, Input, NgModule, Output } from '@angular/core';
@Component({
  selector: 'app-data-child',
  standalone: false,
  templateUrl: './data-child.component.html',
  styleUrl: './data-child.component.scss'
})
export class DataChildComponent {

  // Accept data from Parent using @Input()
  @Input() childData: string = '';

  // Create an EventEmitter to emit data to Parent
  @Output() childEvent = new EventEmitter<string>();

  // Method to emit data back to Parent
  sendToParent(): void {
    this.childEvent.emit('Hello from Child!');
  }
}
