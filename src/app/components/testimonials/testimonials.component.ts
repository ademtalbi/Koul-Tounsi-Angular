import { Component, AfterViewInit, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { interval } from 'rxjs';
import { TestimonialsService } from '../../services/testimonials.service';

@Component({
  selector: 'app-testimonials',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './testimonials.component.html',
  styleUrls: ['./testimonials.component.scss']
})
export class TestimonialsComponent implements AfterViewInit {
  @ViewChild('slider') slider!: ElementRef;
  testimonials$ = this.testimonialsService.getTestimonials();

  constructor(private testimonialsService: TestimonialsService) {}

  ngAfterViewInit() {
    const sliderEl = this.slider.nativeElement;

    // Slider automatique toutes les 3 secondes
    interval(3000).subscribe(() => {
      if (sliderEl.scrollWidth - sliderEl.scrollLeft <= sliderEl.clientWidth + 5) {
        sliderEl.scrollTo({ left: 0, behavior: 'smooth' }); // retour au début
      } else {
        sliderEl.scrollBy({ left: 320, behavior: 'smooth' }); // scroll suivant
      }
    });

    // Animation étoiles
    const cards = sliderEl.querySelectorAll('.testimonial-card');
    cards.forEach((card: Element) => {
      const stars = card.querySelectorAll('.star');
      stars.forEach((star: Element, index: number) => {
        star.setAttribute('style', `--i: ${index}`);
      });
    });
  }

  trackByFn(index: number, item: any) {
    return item.id; // ou index si pas d'id
  }
}
