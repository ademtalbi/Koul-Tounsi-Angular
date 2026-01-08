// testimonials.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Testimonial {
  name: string;
  message: string;
  rating: number;
}

@Injectable({ providedIn: 'root' })
export class TestimonialsService {
  private api = 'http://localhost:8080/api/testimonials';

  constructor(private http: HttpClient) {}

  getTestimonials(): Observable<Testimonial[]> {
    return this.http.get<Testimonial[]>(this.api);
  }
}
