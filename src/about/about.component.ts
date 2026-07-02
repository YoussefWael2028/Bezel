import { Component } from '@angular/core';
import { OnDestroy, signal, afterNextRender,NgZone } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css'
})
export class AboutComponent implements OnDestroy {

  private words = ['websites', 'apps', 'softwares'];
  private wordIndex = 0;
  private charIndex = 0;
  private isDeleting = false;
  private timeoutId?: ReturnType<typeof setTimeout>;

  displayedWord = signal('');

  private readonly typingSpeed = 100;
  private readonly deletingSpeed = 60;
  private readonly pauseDuration = 1500;

 constructor(private ngZone: NgZone) {
    afterNextRender(() => {
      this.ngZone.run(() => this.type());
    });
  }

  ngOnDestroy(): void {
    if (this.timeoutId) {
      clearTimeout(this.timeoutId);
    }
  }

  private type(): void {

    const currentWord = this.words[this.wordIndex];
  console.log('type() called, charIndex:', this.charIndex, 'word:', currentWord);
    if (!this.isDeleting) {
      this.charIndex++;
      this.displayedWord.set(currentWord.substring(0, this.charIndex));

      if (this.charIndex === currentWord.length) {
        this.isDeleting = true;
        this.timeoutId = setTimeout(() => this.type(), this.pauseDuration);
        return;
      }
    } else {
      this.charIndex--;
      this.displayedWord.set(currentWord.substring(0, this.charIndex));

      if (this.charIndex === 0) {
        this.isDeleting = false;
        this.wordIndex = (this.wordIndex + 1) % this.words.length;
      }
    }

    const speed = this.isDeleting ? this.deletingSpeed : this.typingSpeed;
    this.timeoutId = setTimeout(() => this.type(), speed);
  }
}
