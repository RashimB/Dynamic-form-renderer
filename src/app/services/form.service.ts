import {Injectable} from '@angular/core';
import {FieldSchema, FormSchema} from '../models/form';
import {FormControl, FormGroup, Validators} from '@angular/forms';

@Injectable({
  providedIn: 'root'
})
export class FormService {

  constructor() {
  }

  getInitialOrDefault(field: FieldSchema) {
    switch (field.type) {
      case 'checkbox':
        return false;
      case 'date':
        return null;
      case "multiselect":
        return [];
      default:
        return '';
    }
  }

  validateField(field: FieldSchema) {
    const validators = [];

    if (field.required || field.validation?.required) {
      validators.push(Validators.required);
    }
    if (field.validation?.pattern) {
      validators.push(Validators.pattern(new RegExp(field.validation.pattern)));
    }
    if (field.validation?.maxLength) {
      validators.push(Validators.maxLength(field.validation.maxLength));
    }
    if (field.validation?.minLength) {
      validators.push(Validators.minLength(field.validation.minLength));
    }
    if (field.type === 'text' && field.name.toLowerCase().includes('email')) {
      validators.push(Validators.email);
    }
    return validators;
  }

  buildForm(schema: FormSchema): FormGroup {
    const formControls: Record<string, FormControl> = {};

    for (const field of schema.fields) {
      const initialOrDefault = this.getInitialOrDefault(field);
      formControls[field.name] = new FormControl(initialOrDefault, this.validateField(field));
    }

    return new FormGroup(formControls);
  }

  handleShowField(field: FieldSchema, form: FormGroup) {
    if (!field.showIf)
      return true;

    const fieldValue = form.get(field?.showIf?.field ?? '')?.value;
    if (field.showIf.equals !== undefined) {
      return fieldValue === field.showIf.equals;
    }
    if (field.showIf.notEquals !== undefined) {
      return fieldValue !== field.showIf.notEquals;
    }
    return true;
  }

  evaluateVisibility(field: FieldSchema,form: FormGroup) {
    const fieldName = form.get(field.name);
    const visible = this.handleShowField(field,form);
    if(visible){
      if(fieldName?.disabled){
        fieldName.enable({emitEvent: false});
        fieldName.updateValueAndValidity({emitEvent: false});
      }
    }else{
      if(fieldName?.enabled){
        fieldName.disable({emitEvent: false});
        fieldName.reset(this.getInitialOrDefault(field));
        fieldName.updateValueAndValidity({emitEvent: false});
      }
    }
  }

  handleShowIfChange(form: FormGroup, schema: FormSchema) {
    for (const field of schema.fields) {
      this.evaluateVisibility(field,form);
    }

    for (const field of schema.fields) {
      const dependentField = field.showIf?.field;
      const dependentFieldControl = form.get(dependentField ?? '');
      if(dependentFieldControl){
        dependentFieldControl.valueChanges.subscribe(()=>{
          this.evaluateVisibility(field,form);
        })
      }

    }

  }
}
