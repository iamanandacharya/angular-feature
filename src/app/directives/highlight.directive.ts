import { Directive, ElementRef, HostBinding, HostListener } from '@angular/core';

@Directive({
  selector: '[appHighlight]',
  standalone: false
})
export class HighlightDirective {

  constructor(
    private el: ElementRef
  ) { }
  // 🔹 Change background color when mouse enters
  @HostListener('mouseenter') onMouseEnter() {
    this.el.nativeElement.style.backgroundColor = 'red';
  }

    // 🔹 Reset background color when mouse leaves
    @HostListener('mouseleave') onMouseLeave() {
      this.el.nativeElement.style.backgroundColor = 'transparent';
    }
    
}
