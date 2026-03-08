import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  contactForm!: FormGroup;
  isSubmitting = false;
  submitMessage = '';

  services = [
    {
      name: 'Custom T-Shirts',
      description: 'Personalized embroidery on t-shirts',
      price_range: '$15 - $30'
    },
    {
      name: 'Hats & Caps',
      description: 'Embroidered logos on hats',
      price_range: '$10 - $20'
    },
    {
      name: 'Bags & Totes',
      description: 'Custom designs on bags',
      price_range: '$20 - $40'
    },
    {
      name: 'Jackets',
      description: 'Professional embroidery on jackets',
      price_range: '$25 - $50'
    },
    {
      name: 'Pillows & Linens',
      description: 'Decorative embroidery',
      price_range: '$30 - $60'
    },
    {
      name: 'Corporate Uniforms',
      description: 'Bulk embroidery for businesses',
      price_range: 'Contact for quote'
    }
  ];

  constructor(private fb: FormBuilder) {}

  ngOnInit() {
    this.contactForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      message: ['', [Validators.required, Validators.minLength(10)]]
    });
  }

  onSubmit() {
    if (this.contactForm.valid) {
      this.isSubmitting = true;
      // Simulate API call
      setTimeout(() => {
        this.submitMessage = 'Thank you for your message! We will get back to you soon.';
        this.contactForm.reset();
        this.isSubmitting = false;
      }, 2000);
    } else {
      this.markFormGroupTouched();
    }
  }

  getErrorMessage(field: string): string {
    const control = this.contactForm.get(field);
    if (control?.hasError('required')) {
      return `${field.charAt(0).toUpperCase() + field.slice(1)} is required`;
    }
    if (control?.hasError('email')) {
      return 'Please enter a valid email';
    }
    if (control?.hasError('minlength')) {
      return `${field.charAt(0).toUpperCase() + field.slice(1)} must be at least ${control.errors?.['minlength'].requiredLength} characters`;
    }
    return '';
  }

  private markFormGroupTouched() {
    Object.keys(this.contactForm.controls).forEach(key => {
      const control = this.contactForm.get(key);
      control?.markAsTouched();
    });
  }
}
