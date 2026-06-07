import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ContentService } from '../../core/services/content.service';
import { MenuService } from '../../core/services/menu.service';
import { SeoService } from '../../core/services/seo.service';
import { MenuModalComponent } from '../../shared/components/menu-modal/menu-modal';
import { ScrollAnimateDirective } from '../../core/directives/scroll-animate.directive';
import { MenuItem } from '../../core/models/index';

@Component({
  selector: 'app-menu-page',
  standalone: true,
  imports: [CommonModule, MenuModalComponent, ScrollAnimateDirective],
  templateUrl: './menu.html',
  styleUrl: './menu.css',
})
export class MenuPageComponent implements OnInit {
  contentService = inject(ContentService);
  menuService = inject(MenuService);
  private seo = inject(SeoService);
  selectedItem = signal<MenuItem | null>(null);

  ngOnInit(): void {
    this.seo.updateMeta({ title: 'Menu', description: 'Explore the full menu at Sri Devi Family Restaurant. Biryanis, starters, main course, tandoor specials, desserts, and beverages.' });
    this.menuService.setCategory('all');
  }

  selectCategory(id: string): void { this.menuService.setCategory(id); }
  openItem(item: MenuItem): void { this.selectedItem.set(item); document.body.style.overflow = 'hidden'; }
  closeItem(): void { this.selectedItem.set(null); document.body.style.overflow = ''; }
}
