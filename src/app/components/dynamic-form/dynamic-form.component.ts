import {Component, EventEmitter, Input, OnChanges, Output, SimpleChanges} from '@angular/core';
import {FieldSchema, FormSchema} from '../../models/form';
import {FormGroup, ReactiveFormsModule} from '@angular/forms';
import {FormService} from '../../services/form.service';
import {DynamicFieldComponent} from '../dynamic-field/dynamic-field.component';
import {MatButton} from '@angular/material/button';

@Component({
  selector: 'app-dynamic-form',
  imports: [
    DynamicFieldComponent,
    MatButton,
    ReactiveFormsModule
  ],
  templateUrl: './dynamic-form.component.html',
  styleUrl: './dynamic-form.component.scss'
})
export class DynamicFormComponent implements OnChanges {
  @Input() InputJSON!: FormSchema;

  @Output() submitted = new EventEmitter<any>();

  form!: FormGroup;

  constructor(private formService: FormService) {
  }

  ngOnChanges(changes: SimpleChanges) {
    if (this.InputJSON) {
      this.form = this.formService.buildForm(this.InputJSON);
      this.formService.handleShowIfChange(this.form, this.InputJSON);
    }
  }

  showField(field: FieldSchema): boolean {
    return this.formService.handleShowField(field, this.form);
  }

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitted.emit(this.form.getRawValue());
  }
}
