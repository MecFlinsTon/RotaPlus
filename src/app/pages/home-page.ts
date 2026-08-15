import { CurrencyPipe } from '@angular/common';
import { Component, OnDestroy, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { experiences } from '../hospitality-data';

@Component({
  selector: 'app-home-page',
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './home-page.html',
  styleUrl: './home-page.css',
})
export class HomePage implements OnDestroy {
  protected readonly experiences = experiences;
  protected readonly activeIndex = signal(0);
  private readonly timer = window.setInterval(() => this.nextSlide(), 5000);

  protected activeExperience() {
    return this.experiences[this.activeIndex()];
  }

  protected selectSlide(index: number): void {
    this.activeIndex.set(index);
  }

  protected nextSlide(): void {
    this.activeIndex.update((index) => (index + 1) % this.experiences.length);
  }

  ngOnDestroy(): void {
    window.clearInterval(this.timer);
  }
}
