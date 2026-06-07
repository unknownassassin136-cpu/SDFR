import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ContentService } from '../../../core/services/content.service';
import { ScrollAnimateDirective } from '../../../core/directives/scroll-animate.directive';

@Component({
  selector: 'app-featured-scroll',
  standalone: true,
  imports: [CommonModule, ScrollAnimateDirective],
  templateUrl: './featured-scroll.html',
  styleUrl: './featured-scroll.css',
})
export class FeaturedScrollComponent {
  private contentService = inject(ContentService);
  items = this.contentService.featuredItems;
  activeIndex = signal(0);

  setActive(index: number): void {
    this.activeIndex.set(index);
  }
}
