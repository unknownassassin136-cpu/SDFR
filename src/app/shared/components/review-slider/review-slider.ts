import { Component, inject, OnInit, OnDestroy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ContentService } from '../../../core/services/content.service';
import { ScrollAnimateDirective } from '../../../core/directives/scroll-animate.directive';

@Component({
  selector: 'app-review-slider',
  standalone: true,
  imports: [CommonModule, ScrollAnimateDirective],
  template: `
    @if (contentService.showReviews()) {
      <section class="reviews section-padding" id="reviews">
        <div class="container-custom">
          <div class="section-header" scrollAnimate="fadeUp">
            <span class="section-label">Testimonials</span>
            <h2>What Our Guests Say</h2>
          </div>
          <div class="reviews-track-wrapper" (mouseenter)="pause()" (mouseleave)="resume()">
            <div class="reviews-track" [class.paused]="isPaused()">
              @for (review of doubledReviews(); track $index) {
                <div class="review-card">
                  <div class="review-stars">
                    @for (star of getStars(review.rating); track $index) {
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="var(--color-gold)" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                    }
                  </div>
                  <p class="review-text">{{ review.review }}</p>
                  <div class="review-author">{{ review.customer_name }}</div>
                </div>
              }
            </div>
          </div>
        </div>
      </section>
    }
  `,
  styleUrl: './review-slider.css',
})
export class ReviewSliderComponent {
  contentService = inject(ContentService);
  reviews = this.contentService.reviews;
  isPaused = signal(false);

  doubledReviews = () => [...this.reviews(), ...this.reviews()];
  getStars = (rating: number) => Array(rating).fill(0);

  pause(): void { this.isPaused.set(true); }
  resume(): void { this.isPaused.set(false); }
}
