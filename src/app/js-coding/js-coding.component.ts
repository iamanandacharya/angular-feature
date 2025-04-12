import { Component } from '@angular/core';

@Component({
  selector: 'app-js-coding',
  standalone: false,
  templateUrl: './js-coding.component.html',
  styleUrl: './js-coding.component.scss'
})
export class JsCodingComponent {
  arr: any[] = ["a", "b", "c", "d", "a"];

  getData() {
    console.log(this.getDataValidation());
  }
  getDataValidation() {
    // A Set in JavaScript is a data structure that stores a collection of unique values, meaning no duplicates are allowed. It can hold values of any data type, including primitive types and objects. Sets are useful when you need to ensure that you only have distinct values in a collection, and the order of elements is based on insertion order.
    let seen = new Set<string>();
    let seen2 = new Set<string>(this.arr);

    // iterate keys
    const myIterator = seen2.keys();
    console.log(myIterator);

    // check duplicate char if present then true else false
    for(let [index, item] of this.arr.entries()) {
      console.log('index ' + index + ' item ' + item);
      // The has() method returns true if a specified value exists in a set.
      if(seen.has(item)) {
        console.log(this.arr.length);
        // matched chount of char
        console.log(seen.size);
        return true;
      }
      else {
        // console.log(seen.size);
      }
      seen.add(item);
    }
    return false;
  }
  backHome() {
    window.history.back();
  }
}
