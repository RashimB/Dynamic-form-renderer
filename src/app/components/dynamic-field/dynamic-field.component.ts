import {Component, Input} from '@angular/core';
import {FieldSchema} from '../../models/form';
import {FormGroup, ReactiveFormsModule} from '@angular/forms';
import {MatFormField, MatOption, MatSelect, MatError} from '@angular/material/select';
import {MatInput} from '@angular/material/input';
import {
  MatDatepicker,
  MatDatepickerInput,
  MatDatepickerModule,
  MatDatepickerToggle
} from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import {MatCheckbox} from '@angular/material/checkbox';
import {MatIcon} from '@angular/material/icon';

@Component({
  selector: 'app-dynamic-field',
  imports: [
    MatFormField,
    MatError,
    MatInput,
    MatDatepickerModule,
    MatDatepickerInput,
    MatDatepickerToggle,
    MatDatepicker,
    MatNativeDateModule,
    MatSelect,
    MatOption,
    MatCheckbox,
    ReactiveFormsModule,
    MatIcon,
  ],
  templateUrl: './dynamic-field.component.html',
  styleUrl: './dynamic-field.component.scss'
})
export class DynamicFieldComponent {
  @Input() field!: FieldSchema;
  @Input() form!: FormGroup;

  getErrorMessage(fieldName: string): string {
    const control = this.form.get(fieldName);
    if (!control || !control.errors || !control.touched) {
      return '';
    }

    const errors = control.errors;
    
    // Check for required error
    if (errors['required']) {
      return this.field.validation?.message || `${this.field.label} is required`;
    }
    
    // Check for pattern error
    if (errors['pattern']) {
      return this.field.validation?.message || `${this.field.label} format is invalid`;
    }
    
    // Check for minLength error
    if (errors['minlength']) {
      const requiredLength = errors['minlength'].requiredLength;
      return this.field.validation?.message || `${this.field.label} must be at least ${requiredLength} characters long`;
    }
    
    // Check for maxLength error
    if (errors['maxlength']) {
      const requiredLength = errors['maxlength'].requiredLength;
      return this.field.validation?.message || `${this.field.label} must be no more than ${requiredLength} characters long`;
    }
    
    // Check for email error (if using email validator)
    if (errors['email']) {
      return this.field.validation?.message || `${this.field.label} must be a valid email address`;
    }
    
    // Default error message
    return this.field.validation?.message || `${this.field.label} is invalid`;
  }
}
