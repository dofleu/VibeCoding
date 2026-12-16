import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './form.html',
  styleUrl: './form.css',
})
export class Form {
  formData = signal({
    fullName: '',
    name: '',
    surname: '',
    email: '',
    password: '',
    location: '',
    deliveryNote: '',
    message: '',
    acceptTerms: false,
    agreePolicy: false,
  });

  submitForm(formType: string) {
    console.log(`${formType} submitted:`, this.formData());
  }

  updateField(field: string, value: any) {
    this.formData.update((data) => ({
      ...data,
      [field]: value,
    }));
  }
}
