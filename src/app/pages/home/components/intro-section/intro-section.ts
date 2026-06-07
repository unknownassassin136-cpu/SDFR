import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScrollAnimateDirective } from '../../../../core/directives/scroll-animate.directive';

@Component({
  selector: 'app-intro-section',
  standalone: true,
  imports: [CommonModule, ScrollAnimateDirective],
  template: `
    <section class="intro section-padding" id="intro">
      <div class="container-custom">
        <div class="intro-grid">
          <div class="intro-text">
            <span class="intro-label" scrollAnimate="fadeUp">Our Story</span>
            <h2 class="intro-heading" scrollAnimate="fadeUp" [animDelay]="100">
              A Family Tradition of Authentic Flavors
            </h2>
            <p class="intro-body" scrollAnimate="fadeUp" [animDelay]="200">
              Sri Devi Family Restaurant was born from a simple belief — that food made with love, using time-honored recipes and the freshest ingredients, has the power to bring people together.
            </p>
            <p class="intro-body" scrollAnimate="fadeUp" [animDelay]="300">
              Nestled in the heart of Lalacheruvu, Rajahmundry, our kitchen carries forward the rich culinary heritage of Andhra Pradesh. Every dish we serve is a tribute to the flavors that have defined family gatherings for generations.
            </p>
            <a routerLink="/about" class="intro-link" scrollAnimate="fadeUp" [animDelay]="400">Discover Our Journey</a>
          </div>
          <div class="intro-image" scrollAnimate="fadeIn" [animDelay]="200">
            <img src="https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=700&q=80" alt="Restaurant kitchen preparing authentic dishes" loading="lazy" />
            <div class="image-accent"></div>
          </div>
        </div>
      </div>
    </section>
  `,
  styleUrl: './intro-section.css',
})
export class IntroSectionComponent {}
