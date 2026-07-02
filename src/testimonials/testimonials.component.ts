import { Component, OnDestroy, signal, afterNextRender, NgZone } from '@angular/core';

interface TestimonialSlide {
  image: string;
  name: string;
  title: string;
  review: string;
}

@Component({
  selector: 'app-testimonials',
  standalone: true,
  imports: [],
  templateUrl: './testimonials.component.html',
  styleUrl: './testimonials.component.css'
})
export class TestimonialsComponent implements OnDestroy {

  slides: TestimonialSlide[] = [
    {
      image: 'assets/imgs/testimonial-1.jpg',
      name: 'Marissa Mayer',
      title: 'CEO, YAHOO',
      review: 'Quo rem cumque facere modi beatae. Deleniti nisi, repellat quae aspernatur consequatur consequuntur, fugit asperiores delectus beatae. Quae veniam, quidem cupiditate quia? Ut iste deleniti.'
    },
    {
      image: 'assets/imgs/testimonial-2.jpg',
      name: 'Mark Zuckerberg',
      title: 'FOUNDER & CEO, FACEBOOK',
      review: 'Consectetur adipisicing elit. Perspiciatis aperiam quaerat iure veritatis fugit debitis, repellat aut accusantium culpa ipsum ex ipsa blanditiis recusandae, sit similique, eius assumenda porro pariatur.'
    }
  ];

  currentSlide = signal(0);
  private intervalId?: ReturnType<typeof setInterval>;

  constructor(private ngZone: NgZone) {
    afterNextRender(() => {
      this.ngZone.run(() => this.startAutoplay());
    });
  }

  ngOnDestroy(): void {
    if (this.intervalId) clearInterval(this.intervalId);
  }

  startAutoplay(): void {
    this.intervalId = setInterval(() => this.next(), 5000);
  }

  next(): void {
    this.currentSlide.set((this.currentSlide() + 1) % this.slides.length);
  }

  prev(): void {
    this.currentSlide.set((this.currentSlide() - 1 + this.slides.length) % this.slides.length);
  }

  goToSlide(index: number): void {
    this.currentSlide.set(index);
  }
}
