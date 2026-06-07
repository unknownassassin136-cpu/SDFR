import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ContentService } from '../../../core/services/content.service';
import { ScrollAnimateDirective } from '../../../core/directives/scroll-animate.directive';
import { GalleryItem } from '../../../core/models/index';

@Component({
  selector: 'app-gallery-preview',
  standalone: true,
  imports: [CommonModule, RouterModule, ScrollAnimateDirective],
  template: `
    <section class="gallery-preview section-padding" id="gallery">
      <div class="container-custom">
        <div class="section-header" scrollAnimate="fadeUp">
          <span class="section-label">Gallery</span>
          <h2>A Glimpse Inside</h2>
          <p>From the sizzle of the kitchen to the warmth of our dining space.</p>
        </div>
        <div class="masonry-grid" scrollAnimate="fadeUp" [animDelay]="200">
          @for (item of previewItems(); track item.id; let i = $index) {
            <div class="masonry-item" [class.tall]="i % 3 === 0" (click)="openModal(item)">
              <img [src]="item.media.media_url" [alt]="'Gallery image - ' + item.category" loading="lazy" />
              <div class="masonry-overlay">
                <span class="masonry-category">{{ item.category }}</span>
              </div>
            </div>
          }
        </div>
        <div class="gallery-cta" scrollAnimate="fadeUp" [animDelay]="300">
          <a routerLink="/gallery" class="btn btn-primary">View Full Gallery</a>
        </div>
      </div>
    </section>

    @if (modalItem()) {
      <div class="gallery-modal" (click)="closeModal()" role="dialog" aria-label="Image preview">
        <div class="modal-content" (click)="$event.stopPropagation()">
          <button class="modal-close" (click)="closeModal()" aria-label="Close image">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
          </button>
          <img [src]="modalItem()!.media.media_url" [alt]="modalItem()!.category" />
        </div>
      </div>
    }
  `,
  styleUrl: './gallery-preview.css',
})
export class GalleryPreviewComponent {
  private contentService = inject(ContentService);
  modalItem = signal<GalleryItem | null>(null);

  previewItems = () => this.contentService.galleryItems().slice(0, 8);

  openModal(item: GalleryItem): void { this.modalItem.set(item); document.body.style.overflow = 'hidden'; }
  closeModal(): void { this.modalItem.set(null); document.body.style.overflow = ''; }
}
