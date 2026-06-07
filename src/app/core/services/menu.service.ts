import { Injectable, signal, computed } from '@angular/core';
import { ContentService } from './content.service';
import { MenuItem } from '../models/index';

@Injectable({ providedIn: 'root' })
export class MenuService {
  readonly activeCategory = signal<string>('all');
  readonly searchQuery = signal<string>('');

  readonly filteredItems = computed(() => {
    let items = this.contentService.menuItems();
    const category = this.activeCategory();
    const query = this.searchQuery().toLowerCase().trim();

    if (category !== 'all') {
      items = items.filter(item => item.category_id === category);
    }

    if (query) {
      items = items.filter(item =>
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.ingredients.toLowerCase().includes(query)
      );
    }

    return items;
  });

  constructor(private contentService: ContentService) {}

  setCategory(categoryId: string): void {
    this.activeCategory.set(categoryId);
  }

  setSearch(query: string): void {
    this.searchQuery.set(query);
  }

  getItemById(id: string): MenuItem | undefined {
    return this.contentService.menuItems().find(item => item.id === id);
  }
}
