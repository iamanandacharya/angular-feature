import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JsCodingComponent } from './js-coding.component';

describe('JsCodingComponent', () => {
  let component: JsCodingComponent;
  let fixture: ComponentFixture<JsCodingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [JsCodingComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(JsCodingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
