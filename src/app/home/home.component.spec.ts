import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HomeComponent } from './home.component';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';

describe('HomeComponent', () => {
  let component: HomeComponent;
  let fixture: ComponentFixture<HomeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [HomeComponent],
      imports: [ReactiveFormsModule, FormsModule]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the form with 3 controls', () => {
    // Check if the Form is Created
    expect(component).toBeTruthy();
    expect(component.taskForm).toBeTruthy();
    // expect(component.taskForm.contains('task')).toBeTruthy();
    // expect(component.taskForm.contains('description')).toBeTruthy();
    // expect(component.taskForm.contains('priorrity')).toBeTruthy();
  });
  // Test Case: Form Should be Invalid When Empty
  it('It should be show error while empty form', () => {
    expect(component.taskForm.valid).toBeFalse();
  });
  // Test Case: Validate task Field
  it('it should be validate task field', () => {
    let task = component.taskForm.controls['task'];
    task.setValue('as');
    expect(task.valid).toBeFalse();
  })
  // Test Case: Validate priority Field
  it('should validate priority field', () => {
    let priorityControls = component.taskForm.controls['priority'];
    priorityControls.setValue('as');
    expect(priorityControls.valid).toBeFalse();// MinLength is 3
  })

  // Test Case: Validate description Field
  it('should validate description field', () => {
    let descriptionController = component.taskForm.controls['description'];
    descriptionController.setValue('as');
    expect(descriptionController.valid).toBeFalse();// MinLength is 3
  });

  it('shuld create submit form', () => {
    component.taskForm.setValue({ task: 'test', description: 'test', priority: 'test' });
    component.createTask();
    expect(component.taskList.length).toBe(1);
    expect(component.taskList[0]).toEqual({ task: 'test', description: 'test', priority: 'test'  });
  })

  it('should addition of number', () => {
    component.number1 = 1;
    component.number2 = 2;
    component.addNumber(component.number1, component.number2);
    expect(component.result).toBe(3);
  })

});
