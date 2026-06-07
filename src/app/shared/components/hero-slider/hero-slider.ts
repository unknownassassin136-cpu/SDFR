import { Component, OnInit, OnDestroy, inject, signal, ElementRef, viewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ContentService } from '../../../core/services/content.service';
import { AnimationService } from '../../../core/services/animation.service';
import { HeroItem } from '../../../core/models/index';

@Component({
  selector: 'app-hero-slider',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero-slider.html',
  styleUrl: './hero-slider.css',
})
export class HeroSliderComponent implements OnInit, OnDestroy {
  private contentService = inject(ContentService);
  private animService = inject(AnimationService);

  heroItems = this.contentService.heroItems;
  currentIndex = signal(0);
  displayCards = signal<HeroItem[]>([]);
  private intervalId: any;

  ngOnInit(): void {
    this.updateCards();
    this.startAutoPlay();
  }

  ngOnDestroy(): void {
    if (this.intervalId) clearInterval(this.intervalId);
  }

  private startAutoPlay(): void {
    this.intervalId = setInterval(() => {
      this.next();
    }, 5000);
  }

  private next(): void {
    const items = this.heroItems();
    if (items.length === 0) return;
    this.currentIndex.update(i => (i + 1) % items.length);
    this.updateCards();
  }

  private updateCards(): void {
    const items = this.heroItems();
    if (items.length === 0) return;
    const menuItems = this.contentService.menuItems();
    const shuffled = [...menuItems].sort(() => Math.random() - 0.5);
    // We don't have HeroItem cards, we use menu items for floating cards
    this.displayCards.set(items);
  }

  get currentHero(): HeroItem | undefined {
    const items = this.heroItems();
    return items[this.currentIndex()];
  }

  get floatingItems() {
    const menuItems = this.contentService.menuItems();
    const idx = this.currentIndex();
    const start = (idx * 4) % menuItems.length;
    return menuItems.slice(start, start + 4).length >= 4
      ? menuItems.slice(start, start + 4)
      : menuItems.slice(0, 4);
  }

  brand = this.contentService.brandSettings;
}
