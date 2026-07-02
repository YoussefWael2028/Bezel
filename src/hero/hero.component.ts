import { Component, OnDestroy, signal, afterNextRender } from '@angular/core';

interface HeroSlide {
  image: string;
  title: string;
  subtitle: string;
  primaryCta: string;
  primaryLink: string;
  secondaryCta: string;
  secondaryLink: string;
}

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.css'
})
export class HeroComponent implements OnDestroy {



  slides: HeroSlide[] = [
    {
      image: 'assets/imgs/bg-image-28.jpg',
      title: 'Get Awesome.',
      subtitle: 'We are an innovative company making digital stuff.',
      primaryCta: 'Read More',
      primaryLink: '#about',
      secondaryCta: 'Contact',
      secondaryLink: '#contact'
    },
    {
      image: 'assets/imgs/bg-image-29.jpg',
      title: 'Create With Bezel.',
      subtitle: 'We help ambitious companies create new value.',
      primaryCta: 'Hire Us',
      primaryLink: '#contact',
      secondaryCta: 'Services',
      secondaryLink: '#services'
    }
  ];
 currentSlide = signal(0);

  private intervalId?: ReturnType<typeof setInterval>;

  constructor() {
    afterNextRender(() => {
      this.startAutoplay();
    });
  }

  ngOnDestroy(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  startAutoplay(): void {
    this.intervalId = setInterval(() => {
      this.next();
    }, 5000);
  }

  next(): void {
    this.currentSlide.set((this.currentSlide() + 1) % this.slides.length);
  }

  goToSlide(index: number): void {
    this.currentSlide.set(index);
  }
  prev(): void {
  this.currentSlide.set(
    (this.currentSlide() - 1 + this.slides.length) % this.slides.length
  );
}
}
