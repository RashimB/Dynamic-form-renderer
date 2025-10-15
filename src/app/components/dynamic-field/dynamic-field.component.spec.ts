import {ComponentFixture, TestBed} from '@angular/core/testing';
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import {MatSelectModule} from '@angular/material/select';
import {MatCheckboxModule} from '@angular/material/checkbox';
import {MatDatepickerModule} from '@angular/material/datepicker';
import {MatNativeDateModule} from '@angular/material/core';
import {MatIconModule} from '@angular/material/icon';

import {DynamicFieldComponent} from './dynamic-field.component';
import {FieldSchema} from '../../models/form';

describe('DynamicFieldComponent', () => {
  let component: DynamicFieldComponent;
  let fixture: ComponentFixture<DynamicFieldComponent>;

  const mockTextField: FieldSchema = {
    label: 'Full Name',
    name: 'fullName',
    type: 'text',
    required: true,
    placeholder: 'Enter your full name'
  };

  const mockEmailField: FieldSchema = {
    label: 'Email',
    name: 'email',
    type: 'text',
    required: true,
    validation: {
      pattern: '^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$',
      message: 'Invalid email format'
    }
  };

  const mockTextareaField: FieldSchema = {
    label: 'Description',
    name: 'description',
    type: 'textarea',
    placeholder: 'Enter description'
  };

  const mockDropdownField: FieldSchema = {
    label: 'Country',
    name: 'country',
    type: 'dropdown',
    options: ['USA', 'Canada', 'UK', 'Australia']
  };

  const mockMultiselectField: FieldSchema = {
    label: 'Skills',
    name: 'skills',
    type: 'multiselect',
    options: ['JavaScript', 'TypeScript', 'Angular', 'React']
  };

  const mockCheckboxField: FieldSchema = {
    label: 'Subscribe to newsletter',
    name: 'subscribe',
    type: 'checkbox'
  };

  const mockDateField: FieldSchema = {
    label: 'Birth Date',
    name: 'birthDate',
    type: 'date'
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        DynamicFieldComponent,
        ReactiveFormsModule,
        BrowserAnimationsModule,
        MatFormFieldModule,
        MatInputModule,
        MatSelectModule,
        MatCheckboxModule,
        MatDatepickerModule,
        MatNativeDateModule,
        MatIconModule
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DynamicFieldComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('Text Field', () => {
    beforeEach(() => {
      component.field = mockTextField;
      component.form = new FormGroup({
        fullName: new FormControl('', Validators.required)
      });
      fixture.detectChanges();
    });

    it('should render text input field', () => {
      const input = fixture.nativeElement.querySelector('input[type="text"]');
      expect(input).toBeTruthy();
    })

    it('should display field label', () => {
      const label = fixture.nativeElement.querySelector('.field-label');
      expect(label.textContent.trim()).toContain('Full Name');
    });

    it('should display required indicator for required fields', () => {
      const requiredIndicator = fixture.nativeElement.querySelector('.required-indicator');
      expect(requiredIndicator).toBeTruthy();
      expect(requiredIndicator.textContent.trim()).toBe('*');
    });

    it('should display placeholder', () => {
      const inputElement = fixture.nativeElement.querySelector('input[type="text"]');
      expect(inputElement.placeholder).toBe('Enter your full name');
    });
  });

  describe('Textarea Field', () => {
    beforeEach(() => {
      component.field = mockTextareaField;
      component.form = new FormGroup({
        description: new FormControl('')
      });
      fixture.detectChanges();
    });

    it('should render textarea field', () => {
      const textareaElement = fixture.nativeElement.querySelector('textarea');
      expect(textareaElement).toBeTruthy();
    });
  });

  describe('Dropdown Field', () => {
    beforeEach(() => {
      component.field = mockDropdownField;
      component.form = new FormGroup({
        country: new FormControl('')
      });
      fixture.detectChanges();
    });

    it('should render dropdown field', () => {
      const selectElement = fixture.nativeElement.querySelector('mat-select');
      expect(selectElement).toBeTruthy();
    });

    it('should have dropdown with correct form control', () => {
      const selectElement = fixture.nativeElement.querySelector('mat-select');
      expect(selectElement).toBeTruthy();

      expect(component.form.get('country')).toBeTruthy();
    });
  });

  describe('Multiselect Field', () => {
    beforeEach(() => {
      component.field = mockMultiselectField;
      component.form = new FormGroup({
        skills: new FormControl([])
      });
      fixture.detectChanges();
    });

    it('should render multiselect field', () => {
      const selectElement = fixture.nativeElement.querySelector('mat-select[multiple]');
      expect(selectElement).toBeTruthy();
    });
  });

  describe('Checkbox Field', () => {
    beforeEach(() => {
      component.field = mockCheckboxField;
      component.form = new FormGroup({
        subscribe: new FormControl(false)
      });
      fixture.detectChanges();
    });

    it('should render checkbox field', () => {
      const checkboxElement = fixture.nativeElement.querySelector('mat-checkbox');
      expect(checkboxElement).toBeTruthy();
    });
  });

  describe('Date Field', () => {
    beforeEach(() => {
      component.field = mockDateField;
      component.form = new FormGroup({
        birthDate: new FormControl(null)
      });
      fixture.detectChanges();
    });

    it('should render date field with readonly input', () => {
      const dateInputElement = fixture.nativeElement.querySelector('input[readonly]');
      expect(dateInputElement).toBeTruthy();
    });

    it('should have form control for date field', () => {
      expect(component.form.get('birthDate')).toBeTruthy();
    });
  });

  describe('Error messages',()=>{
    let form: FormGroup;
    beforeEach(() => {
      form = new FormGroup({
        email: new FormControl('', [Validators.required,Validators.email]),
      })
      component.form = form;
    })
    it('should render email field', () => {
      component.field = mockEmailField;
      const errorMessage = component.getErrorMessage('email');
      expect(errorMessage).toBe('');
    })
    it('should return empty string when control is not touched', () => {
      component.field = mockEmailField;
      form.get('email')?.setErrors({ required: true });
      const errorMessage = component.getErrorMessage('email');
      expect(errorMessage).toBe('');
    });

    it('should return required error message', () => {
      component.field = mockEmailField;
      form.get('email')?.setErrors({ required: true });
      form.get('email')?.markAsTouched();
      const errorMessage = component.getErrorMessage('email');
      expect(errorMessage).toBe('Invalid email format');
    });

    it('should return default required message when no custom message', () => {
      component.field = {...mockEmailField, validation: {required: true}};
      form.get('email')?.setErrors({ required: true });
      form.get('email')?.markAsTouched();
      const errorMessage = component.getErrorMessage('email');
      expect(errorMessage).toBe('Email is required');
    });

    it('should return pattern error message', () => {
      component.field = mockEmailField;
      form.get('email')?.setErrors({ pattern: { requiredPattern: '^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$', actualValue: 'invalid' } });
      form.get('email')?.markAsTouched();
      const errorMessage = component.getErrorMessage('email');
      expect(errorMessage).toBe('Invalid email format');
    });

    it('should return email error message', () => {
      component.field = mockEmailField;
      form.get('email')?.setErrors({ email: true });
      form.get('email')?.markAsTouched();
      const errorMessage = component.getErrorMessage('email');
      expect(errorMessage).toBe('Invalid email format');
    });
  })



});
