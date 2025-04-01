import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'myCustom',
  standalone: false
})
export class MyCustomPipe implements PipeTransform {

    // The transform method gets the input and returns the transformed value
    transform(value: string): string {
      if (!value) return value;  // In case the value is null or undefined
      return value.toUpperCase();  // Converts the value to uppercase
    }

}
