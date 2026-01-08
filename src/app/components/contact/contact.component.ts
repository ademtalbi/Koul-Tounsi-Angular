import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ContactService } from '../../services/contact.service';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss']
})
export class ContactComponent {

  name = '';
  email = '';
  message = '';
  submitted = false;
  loading = false;
  error = false;

  maxMessageLength = 500;

  constructor(private contactService: ContactService) {}

  get isFormValid(): boolean {
    return (
      this.name.trim() !== '' &&
      this.email.trim() !== '' &&
      this.message.trim() !== ''
    );
  }

  // 👇 هنا البلاصة الصحيحة
  submitForm() {
    if (!this.isFormValid) return;

    this.loading = true;
    this.error = false;

    const formData = {
      name: this.name,
      email: this.email,
      message: this.message
    };

    this.contactService.submitContactForm(formData).subscribe({
      next: () => {
        this.submitted = true;
        this.loading = false;

        // reset form after animation
        setTimeout(() => {
          this.name = '';
          this.email = '';
          this.message = '';
          this.submitted = false;
        }, 3000);
      },
      error: (err: any) => {
        console.error(err);
        this.loading = false;
        this.error = true;
      }
    });
  }
}
