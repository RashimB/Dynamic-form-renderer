import {TestBed} from '@angular/core/testing';

import {FormService} from './form.service';
import {FieldSchema, FormSchema} from '../models/form';
import {FormGroup, Validators} from '@angular/forms';

describe('FormService', () => {
  let service: FormService;

  const mockTextField: FieldSchema = {
    label: 'Full Name',
    name: 'fullName',
    type: 'text',
    required: true
  };

  const mockEmailField: FieldSchema = {
    label: 'Email',
    name: 'email',
    type: 'text',
    required: true,
    validation: {
      pattern: '^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$',
      message: 'Invalid email'
    }
  };

  const mockCheckboxField: FieldSchema = {
    label: 'Subscribe',
    name: 'subscribe',
    type: 'checkbox'
  };

  const mockDateField: FieldSchema = {
    label: 'Birth Date',
    name: 'birthDate',
    type: 'date'
  };

  const mockMultiselectField: FieldSchema = {
    label: 'Skills',
    name: 'skills',
    type: 'multiselect',
    options: ['JavaScript', 'TypeScript', 'Angular']
  };

  const mockConditionalField: FieldSchema = {
    label: 'Newsletter Topic',
    name: 'newsletterTopic',
    type: 'dropdown',
    options: ['Tech', 'Design'],
    showIf: {
      field: 'subscribe',
      equals: true
    }
  };

  const mockFormSchema: FormSchema = {
    title: 'User Registration',
    fields: [
      mockTextField,
      mockEmailField,
      mockCheckboxField,
      mockDateField,
      mockMultiselectField,
      mockConditionalField
    ]
  };

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FormService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('getInitialOrDefault()', () => {
    it('should return false for checkbox', () => {
      const result = service.getInitialOrDefault(mockCheckboxField)
      expect(result).toBe(false);
    });

    it('should return null for date', () => {
      const result = service.getInitialOrDefault(mockDateField)
      expect(result).toBe(null);
    });

    it('should return empty array for multiselect', () => {
      const result = service.getInitialOrDefault(mockMultiselectField)
      expect(result).toEqual([]);
    });

    it('should return empty string for text', () => {
      const result = service.getInitialOrDefault(mockTextField)
      expect(result).toBe('');
    });
  })
  describe('buildForm', () => {
    it('should create a form with correct controls', () => {
      const form = service.buildForm(mockFormSchema);
      expect(form).toBeInstanceOf(FormGroup);
      expect(form.get('fullName')).toBeTruthy();
      expect(form.get('email')).toBeTruthy();
      expect(form.get('subscribe')).toBeTruthy();
      expect(form.get('birthDate')).toBeTruthy();
      expect(form.get('skills')).toBeTruthy();
      expect(form.get('newsletterTopic')).toBeTruthy();
    });

    it('should set correct initial values', () => {
      const form = service.buildForm(mockFormSchema);
      expect(form.get('fullName')?.value).toBe('');
      expect(form.get('email')?.value).toBe('');
      expect(form.get('subscribe')?.value).toBe(false);
      expect(form.get('birthDate')?.value).toBe(null);
      expect(form.get('skills')?.value).toEqual([]);
      expect(form.get('newsletterTopic')?.value).toBe('');
    });

  });
  describe('validateField', () => {
    it('should return empty array for fields with no validation', () => {
      const field: FieldSchema = {
        label: 'Name',
        name: 'name',
        type: 'text'
      };
      const validators = service.validateField(field);
      expect(validators).toEqual([]);
    });

    it('should add required validator for fields with validation.required', () => {
      const field: FieldSchema = {
        label: 'Name',
        name: 'name',
        type: 'text',
        validation: {required: true}
      };
      const validators = service.validateField(field);
      expect(validators.length).toBe(1);
      expect(validators[0]).toBe(Validators.required);
    });

    it('should add pattern validator for fields with pattern', () => {
      const validators = service.validateField(mockEmailField);
      expect(validators.length).toBe(3);
    });
  });
});
