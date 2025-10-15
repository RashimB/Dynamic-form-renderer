export type FieldType = 'text' | 'textarea' | 'checkbox' | 'date' | 'dropdown' | 'multiselect';

export type ValidationRule = {
  required?: boolean;
  message?: string;
  pattern?: string;
  maxLength?: number;
  minLength?: number;
}

export type ShowIfRule = {
  field?: string;
  equals?: any;
  notEquals?: any;
  in?:any[];
}

export type FieldSchema = {
  label: string;
  name: string;
  required?: boolean;
  type: FieldType;
  validation?: ValidationRule;
  options?: string[];
  placeholder?: string;
  showIf?: ShowIfRule;
}

export type FormSchema = {
  title?: string;
  fields: FieldSchema[];
}
