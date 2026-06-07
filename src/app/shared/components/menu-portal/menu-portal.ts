import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ContentService } from '../../../core/services/content.service';
import { ScrollAnimateDirective } from '../../../core/directives/scroll-animate.directive';
import { Category, MenuItem } from '../../../core/models/index';

@Component({
  selector: 'app-menu-portal',
  standalone: true,
  imports: [CommonModule, RouterModule, ScrollAnimateDirective],
  templateUrl: './menu-portal.html',
  styleUrl: './menu-portal.css',
})
export class MenuPortalComponent {
  private contentService = inject(ContentService);
  categories = this.contentService.categories;
  isOpen = signal(false);
  selectedCategory = signal<Category | null>(null);
  hoveredCategory = signal<Category | null>(null);

  open(): void { this.isOpen.set(true); }
  close(): void { this.isOpen.set(false); this.selectedCategory.set(null); }

  selectCategory(cat: Category): void { this.selectedCategory.set(cat); }
  clearSelection(): void { this.selectedCategory.set(null); }

  getCategoryItems(catId: string): MenuItem[] {
    return this.contentService.getMenuItemsByCategory(catId).slice(0, 4);
  }

  getAngle(index: number, total: number): number {
    return (360 / total) * index - 90;
  }

  getCategoryStyle(index: number, total: number): Record<string, string> {
    const angle = this.getAngle(index, total);
    const radius = 220;
    const x = Math.cos((angle * Math.PI) / 180) * radius;
    const y = Math.sin((angle * Math.PI) / 180) * radius;
    return {
      transform: `translate(${x}px, ${y}px)`,
      'transition-delay': `${index * 0.08}s`,
    };
  }
}
