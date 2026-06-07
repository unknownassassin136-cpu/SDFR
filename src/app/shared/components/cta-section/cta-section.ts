import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ScrollAnimateDirective } from '../../../core/directives/scroll-animate.directive';

@Component({
  selector: 'app-cta-section',
  standalone: true,
  imports: [CommonModule, RouterModule, ScrollAnimateDirective],
  template: `
    <section class="cta-section">
      <div class="cta-bg">
        <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1400&q=80" alt="Dining experience" loading="lazy" />
      </div>
      <div class="cta-overlay"></div>
      <div class="cta-content" scrollAnimate="fadeUp">
        <h2>Experience The Taste</h2>
        <p>Join us for a memorable dining experience that celebrates the richness of Indian cuisine.</p>
        <div class="cta-actions">
          <a routerLink="/menu" class="btn btn-primary">View Full Menu</a>
          <a routerLink="/contact" class="btn btn-outline">Contact Us</a>
        </div>
      </div>
    </section>
  `,
  styleUrl: './cta-section.css',
})
export class CtaSectionComponent {}
