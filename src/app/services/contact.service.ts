import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface ContactForm {
  name: string;
  email: string;
  message: string;
}

export interface ContactInfo {
  address: string;
  phone: string;
  email: string;
  hours: string;
}

@Injectable({
  providedIn: 'root'
})
export class ContactService {

  private apiUrl = 'http://localhost:8080/api/contact';

  private contactInfo: ContactInfo = {
    address: '123 Medina Street, Tunis, Tunisia',
    phone: '+216 12 345 678',
    email: 'info@koultounsi.com',
    hours: 'Mon-Sun: 11:00 AM - 11:00 PM'
  };

  constructor(private http: HttpClient) {}

  getContactInfo(): ContactInfo {
    return this.contactInfo;
  }

  // ✅ HERE: real backend call
  submitContactForm(formData: ContactForm): Observable<string> {
    return this.http.post(
      this.apiUrl,
      formData,
      { responseType: 'text' }
    );
  }
}
