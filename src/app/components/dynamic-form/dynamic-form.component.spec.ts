import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SimpleChanges } from '@angular/core';

import { DynamicFormComponent } from './dynamic-form.component';
import { FormSchema } from '../../models/form';
import {FormBuilder, ReactiveFormsModule, FormGroup, FormControl, Validators} from '@angular/forms';
import {FormService} from '../../services/form.service';
import { DynamicFieldComponent } from '../dynamic-field/dynamic-field.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatIconModule } from '@angular/material/icon';

describe('DynamicFormComponent', () => {
  let component: DynamicFormComponent;
  let fixture: ComponentFixture<DynamicFormComponent>;
  let mockFormService: jasmine.SpyObj<FormService>;

  const mockFormSchema: FormSchema = {
    title: "User Registration",
    fields: [
      { label: 'Full Name', name: 'fullName', type: 'text', required: true },
      { label: 'Email', name: 'email', type: 'text', required: true,
        validation: { pattern: '^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$', message: 'Invalid email' } },
      { label: 'Date of Birth', name: 'dob', type: 'date' },
      { label: 'Subscribe', name: 'subscribe', type: 'checkbox' },
      { label: 'Topic', name: 'newsletterTopic', type: 'dropdown',
        options: ['Tech', 'Design'], showIf: { field: 'subscribe', equals: true } },
    ],
  };

  beforeEach(async () => {
    mockFormService = jasmine.createSpyObj('FormService', ['buildForm', 'handleShowIfChange', 'handleShowField']);

    const mockFormGroup = new FormGroup({
      fullName: new FormControl('', { validators: [Validators.required] }),
      email: new FormControl('', { validators: [Validators.required, Validators.email] }),
      dob: new FormControl(null),
      subscribe: new FormControl(false),
      newsletterTopic: new FormControl('')
    });

    mockFormService.buildForm.and.returnValue(mockFormGroup);
    mockFormService.handleShowField.and.returnValue(true);

    await TestBed.configureTestingModule({
      imports: [
        DynamicFormComponent,
        DynamicFieldComponent,
        ReactiveFormsModule,
        BrowserAnimationsModule,
        MatButtonModule,
        MatFormFieldModule,
        MatInputModule,
        MatSelectModule,
        MatCheckboxModule,
        MatDatepickerModule,
        MatNativeDateModule,
        MatIconModule
      ],
      providers: [
        FormBuilder,
        { provide: FormService, useValue: mockFormService },
      ],
    })
    .compileComponents();

    fixture = TestBed.createComponent(DynamicFormComponent);
    component = fixture.componentInstance;
    component.InputJSON = mockFormSchema;
    const changes: SimpleChanges = {
      InputJSON: {
        currentValue: mockFormSchema,
        previousValue: undefined,
        firstChange: true,
        isFirstChange: () => true
      }
    };
    component.ngOnChanges(changes);
    fixture.detectChanges();
  });

  it('should create', () => {
   expect(component).toBeTruthy();
  });

  it('should initialize form with correct fields', () => {
    expect(component.form).toBeDefined();
    expect(component.form.get('fullName')).toBeDefined();
    expect(component.form.get('email')).toBeDefined();
    expect(component.form.get('subscribe')).toBeDefined();
    expect(component.form.get('newsletterTopic')).toBeDefined();
  });

  it('should call FormService.buildForm when InputJSON is set', () => {
    expect(mockFormService.buildForm).toHaveBeenCalledWith(mockFormSchema);
  });

  it('should call FormService.handleShowIfChange when InputJSON is set', () => {
    expect(mockFormService.handleShowIfChange).toHaveBeenCalledWith(component.form, mockFormSchema);
  });

  it('should call FormService.handleShowField when showField is called', () => {
    const field = mockFormSchema.fields[0];
    component.showField(field);
    expect(mockFormService.handleShowField).toHaveBeenCalledWith(field, component.form);
  });

  it('should get result for submit with form data when form is valid', () => {
    spyOn(component.submitted, 'emit');

    component.form.patchValue({
      fullName: 'John Doe',
      email: 'john@example.com',
      subscribe: true,
      newsletterTopic: 'Tech',
      dob:null
    });

    component.onSubmit();

    expect(component.submitted.emit).toHaveBeenCalledWith({
      fullName: 'John Doe',
      email: 'john@example.com',
      subscribe: true,
      newsletterTopic: 'Tech',
      dob:null
    });
  });

  it('should not get result for submit with form data when form is invalid', () => {
    spyOn(component.submitted, 'emit');

    component.form.patchValue({
      fullName: '',
      email: '',
      subscribe: true,
      newsletterTopic: 'Tech'
    });

    component.onSubmit();

    expect(component.submitted.emit).not.toHaveBeenCalled();
  });
});
