import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ContentService } from '../../core/services/content.service';
import { SeoService } from '../../core/services/seo.service';
import { ScrollAnimateDirective } from '../../core/directives/scroll-animate.directive';
import { GalleryItem } from '../../core/models/index';

@Component({
  selector: 'app-gallery-page',
  standalone: true,
  imports: [CommonModule, ScrollAnimateDirective],
  templateUrl: './gallery.html',
  styleUrl: './gallery.css',
})
export class GalleryPageComponent implements OnInit {
  contentService = inject(ContentService);
  private seo = inject(SeoService);
  
  activeCategory = signal<string>('All');
  modalItem = signal<GalleryItem | null>(null);

  categories = ['All', 'Food', 'Interior', 'Kitchen', 'Events'];

  ngOnInit(): void {
    this.seo.updateMeta({ title: 'Gallery', description: 'Explore the ambiance, dishes, and events at Sri Devi Family Restaurant through our visual gallery.' });
  }

  setCategory(category: string): void {
    this.activeCategory.set(category);
  }

  get filteredItems(): GalleryItem[] {
    return this.contentService.getGalleryByCategory(this.activeCategory());
  }

  openModal(item: GalleryItem): void { 
    this.modalItem.set(item); 
    document.body.style.overflow = 'hidden'; 
  }
  
  closeModal(): void { 
    this.modalItem.set(null); 
    document.body.style.overflow = ''; 
  }
}
