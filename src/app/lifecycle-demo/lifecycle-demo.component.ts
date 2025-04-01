import { 
  Component, 
  OnInit, 
  OnChanges, 
  SimpleChanges, 
  DoCheck, 
  AfterContentInit, 
  AfterContentChecked, 
  AfterViewInit, 
  AfterViewChecked, 
  OnDestroy, 
  Input 
} from '@angular/core';
import { ActivatedRoute } from '@angular/router';
@Component({
  selector: 'app-lifecycle-demo',
  standalone: false,
  templateUrl: './lifecycle-demo.component.html',
  styleUrl: './lifecycle-demo.component.scss'
})
export class LifecycleDemoComponent implements OnInit, OnChanges, DoCheck, AfterContentInit, AfterContentChecked, AfterViewInit, AfterViewChecked, OnDestroy {
  @Input() count: number = 0;
  productId: any;
  productName: any;
  constructor(
    private route: ActivatedRoute
  ) {
    console.log('%cConstructor: Component instance created', 'color: orange');
  }

  /** 🔹 1. Called when input property changes */
  ngOnChanges(changes: SimpleChanges) {
    console.log('%cngOnChanges: Input property changed', 'color: blue', changes);
  }

  /** 🔹 2. Called once when component initializes */
  ngOnInit() {
    console.log('%cngOnInit: Component Initialized', 'color: green');
    this.route.queryParams.subscribe(params => {
      this.productId = params['id'];
      this.productName = params['name'];
    });
  }

  /** 🔹 3. Called on every change detection */
  ngDoCheck() {
    console.log('%cngDoCheck: Change detection running', 'color: purple');
  }

  /** 🔹 4. Called once when projected content is initialized */
  ngAfterContentInit() {
    console.log('%cngAfterContentInit: Content projection initialized', 'color: brown');
  }

  /** 🔹 5. Called after projected content is checked */
  ngAfterContentChecked() {
    console.log('%cngAfterContentChecked: Projected content checked', 'color: brown');
  }

  /** 🔹 6. Called once after view (HTML) is initialized */
  ngAfterViewInit() {
    console.log('%cngAfterViewInit: View Initialized', 'color: teal');
  }

  /** 🔹 7. Called after every change detection cycle for the view */
  ngAfterViewChecked() {
    console.log('%cngAfterViewChecked: View Checked', 'color: teal');
  }

  /** 🔹 8. Called just before component is destroyed */
  ngOnDestroy() {
    console.log('%cngOnDestroy: Cleaning Up Before Component is Destroyed', 'color: red');
  }

  increment() {
    this.count++;
  }
}
