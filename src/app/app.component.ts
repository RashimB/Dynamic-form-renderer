import {Component} from '@angular/core';
import {FormSchema} from './models/form';
import {DynamicFormComponent} from './components/dynamic-form/dynamic-form.component';
import {FormsModule} from '@angular/forms';
import {CommonModule} from '@angular/common';
import {MatIcon} from '@angular/material/icon';

@Component({
  selector: 'app-root',
  imports: [
    DynamicFormComponent,
    FormsModule,
    CommonModule,
    MatIcon
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  inputSchema: string = '';
  parsedSchema: FormSchema | null = null;
  parseError: string | null = null;
  submittedData: any = null;
  showSubmissionResult: boolean = false;

  sampleSchema: FormSchema = {
    "title": "User Registration",
    "fields": [
      {
        "label": "Full Name",
        "name": "fullName",
        "type": "text",
        "required": true
      },
      {
        "label": "Email",
        "name": "email",
        "type": "text",
        "required": true,
        "validation": {
          "pattern": "^[a-zA-Z0-9+_.-]+@[a-zA-Z0-9.-]+$",
          "message": "Invalid email address"
        }
      },
      {
        "label": "Date of Birth",
        "name": "dob",
        "type": "date"
      },
      {
        "label": "Gender",
        "name": "gender",
        "type": "dropdown",
        "options": [
          "Male",
          "Female",
          "Other"
        ],
        "required": true
      },
      {
        "label": "Hobbies",
        "name": "hobbies",
        "type": "multiselect",
        "options": [
          "Reading",
          "Sports",
          "Music",
          "Travel"
        ]
      },
      {
        "label": "Subscribe to newsletter",
        "name": "subscribe",
        "type": "checkbox"
      },
      {
        "label": "About Yourself",
        "name": "about",
        "type": "textarea"
      }
    ]
  };

  sampleSchema2:FormSchema={
    "title": "Job Application",
    "fields": [
      {
        "label": "Applicant Name",
        "name": "name",
        "type": "text",
        "required": true
      },
      {
        "label": "Contact Email",
        "name": "contactEmail",
        "type": "text",
        "required": true,
        "validation": {
          "pattern": "^[a-zA-Z0-9+_.-]+@[a-zA-Z0-9.-]+$",
          "message": "Please enter a valid email"
        }
      },
      {
        "label": "Available From",
        "name": "availableFrom",
        "type": "date",
        "required": true
      },
      {
        "label": "Role",
        "name": "role",
        "type": "dropdown",
        "required": true,
        "options": ["Frontend Engineer","Backend Engineer","Full-Stack"]
      },
      {
        "label": "Skills",
        "name": "skills",
        "type": "multiselect",
        "required": true,
        "options": [
          "Angular",
          "React",
          "Node",
          "Java",
          "Python"
        ]
      },
      {
        "label": "Remote Only",
        "name": "remoteOnly",
        "type": "checkbox"
      },
      {
        "label": "Portfolio / About",
        "name": "portfolio",
        "type": "textarea",
        "placeholder": "Links, achievements, summary..."
      },
      {
        "label": "Preferred Location",
        "name": "location",
        "type": "dropdown",
        "options": [
          "Bengaluru",
          "Hyderabad",
          "Pune",
          "Remote"
        ],
        "showIf": {
          "field": "remoteOnly",
          "equals": false
        }
      }
    ]
  }

  sampleSchema3 :FormSchema={
    "title": "Shipping Details",
    "fields": [
      {"label": "Country","name":"country","type":"dropdown","options":["India","USA","UK"],"required": true},
      {"label": "State","name":"state","type":"text","required": true,
        "showIf":{"field":"country","equals":"India"},
        "placeholder":"Required if Country = India"
      },
      {"label":"Postal Code","name":"postalCode","type":"text",
        "validation":{"pattern":"^[0-9]{5,6}$","message":"Enter 5-6 digit code"}
      },
      {"label":"Deliver on Weekend","name":"weekend","type":"checkbox"},
      {"label":"Notes","name":"notes","type":"textarea","placeholder":"Optional"}
    ]
  }


  constructor() {
    this.loadDefaultSchema();
    this.clearSubmissionResult();
  }

  loadDefaultSchema() {
    this.inputSchema = JSON.stringify(this.sampleSchema, null, 2);
    this.parseSchema();
    this.clearSubmissionResult();
  }

  loadSample2() {
    this.inputSchema = JSON.stringify(this.sampleSchema2, null, 2);
    this.parseSchema();
    this.clearSubmissionResult();
  }

  loadSample3() {
    this.inputSchema = JSON.stringify(this.sampleSchema3, null, 2);
    this.parseSchema();
    this.clearSubmissionResult();
  }

  parseSchema() {
    if (!this.inputSchema.trim()) {
      this.parsedSchema = null;
      this.parseError = null;
      return;
    }

    try {
      const parsed = JSON.parse(this.inputSchema);

      if (!parsed.fields || !Array.isArray(parsed.fields)) {
        throw new Error('Schema must have a "fields" array');
      }

      for (const field of parsed.fields) {
        if (!field.name || !field.type || !field.label) {
          throw new Error('Each field must have "name", "type", and "label" properties');
        }
      }

      this.parsedSchema = parsed;
      this.parseError = null;
    } catch (error) {
      this.parseError = "Invalid JSON schema: " + error;
    }
  }

  onSubmit(values: any) {
    this.submittedData = values;
    this.showSubmissionResult = true;
    console.log("Submitted values", values);
  }

  clearSubmissionResult() {
    this.submittedData = null;
    this.showSubmissionResult = false;
  }
}
