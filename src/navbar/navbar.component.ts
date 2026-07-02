import { Component, signal, HostListener, OnDestroy, afterNextRender } from '@angular/core';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent implements OnDestroy {

  isScrolled = signal(false);
  activeSection = signal('home');

  private observer?: IntersectionObserver;

  @HostListener('window:scroll')
  onScroll(): void {
    this.isScrolled.set(window.scrollY > 50);
  }

  constructor() {
    afterNextRender(() => {
      this.observer = new IntersectionObserver(
        (entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              this.activeSection.set(entry.target.id);
            }
          });
        },
        {
          rootMargin: '-40% 0px -55% 0px',
          threshold: 0
        }
      );

      const sections = document.querySelectorAll('[id]');
      sections.forEach(section => this.observer!.observe(section));
    });
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
