# DynamicFormRenderer

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 19.2.17.

## Introduction

This project is a Dynamic Form Renderer built to generate form fields dynamically from a configurable JSON schema, supporting multiple input types, validations, and conditional logic. It’s designed with reusability, scalability, and maintainability in mind, making it adaptable for diverse form use cases across applications.

## Run Locally

1. Open terminal
2. Run command- `npm install`
3. Run command -`npm run start`
4. Add your JSON in given format on UI

## JSON Schema Format

```
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
    "$id": "https://example.com/form.schema.json",
    "title": "FormSchema",
    "type": "object",
    "properties": {
    "title": {
      "type": "string",
        "description": "Optional title of the form"
    },
    "fields": {
      "type": "array",
        "description": "List of fields in the form",
        "items": {
        "type": "object",
          "title": "FieldSchema",
          "properties": {
          "label": {
            "type": "string",
              "description": "Display label for the field"
          },
          "name": {
            "type": "string",
              "description": "Unique name for the field (used in form control)"
          },
          "type": {
            "type": "string",
              "enum": ["text", "textarea", "date", "dropdown", "multiselect", "checkbox"],
              "description": "Type of the field"
          },
          "required": {
            "type": "boolean",
              "description": "Whether the field is required"
          },
          "placeholder": {
            "type": "string",
              "description": "Placeholder text for the field"
          },
          "validation": {
            "type": "object",
              "description": "Validation rules for the field",
              "properties": {
              "required": { "type": "boolean" },
              "message": { "type": "string" },
              "pattern": { "type": "string" },
              "maxLength": { "type": "number" },
              "minLength": { "type": "number" }
            },
            "additionalProperties": false
          },
          "showIf": {
            "type": "object",
              "description": "Conditional display rules for the field",
              "properties": {
              "field": { "type": "string" },
              "equals": {},
              "notEquals": {},
              "in": {
                "type": "array",
                  "items": {}
              }
            },
            "additionalProperties": false
          },
          "options": {
            "type": "array",
              "description": "Available options (for dropdown/multiselect)",
              "items": { "type": "string" }
          }
        },
        "required": ["label", "name", "type"],
          "additionalProperties": false
      }
    }
  },
  "required": ["fields"],
    "additionalProperties": false
}

```

## Sample Input

Sample 1:
```json
{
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
}
```

Sample 2:
```json
{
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
      "options": [
        "Frontend Engineer",
        "Backend Engineer",
        "Full-Stack"
      ]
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
```

## Output

Output will be in this format:

```json
{
  "fullName": "John Smith",
  "email": "john.smith@gmail.com",
  "dob": "1997-06-11T18:30:00.000Z",
  "gender": "Male",
  "hobbies": [
    "Reading",
    "Sports",
    "Music",
    "Travel"
  ],
  "subscribe": true,
  "about": "I am a software engineer"
}
```

![img.png](img.png)

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
npm run test
```
