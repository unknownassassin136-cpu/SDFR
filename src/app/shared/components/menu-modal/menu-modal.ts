import { Component, Input, Output, EventEmitter, inject, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ContentService } from '../../../core/services/content.service';
import { MenuItem } from '../../../core/models/index';

@Component({
  selector: 'app-menu-modal',
  standalone: true,
  imports: [CommonModule],
  template: `
    @if (item) {
      <div class="modal-backdrop" (click)="close.emit()" role="dialog" aria-modal="true" [attr.aria-label]="item.name">
        <div class="modal-card glass-dark" (click)="$event.stopPropagation()">
          <button class="modal-close-btn" (click)="close.emit()" aria-label="Close">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
          </button>

          <div class="modal-image">
            <img [src]="item.media.media_url" [alt]="item.name" />
            <span class="veg-badge" [class.veg]="item.veg_type === 'veg'" [class.non-veg]="item.veg_type === 'non-veg'" [class.egg]="item.veg_type === 'egg'">
              {{ item.veg_type === 'veg' ? 'Veg' : item.veg_type === 'egg' ? 'Egg' : 'Non-Veg' }}
            </span>
          </div>

          <div class="modal-body">
            <h3>{{ item.name }}</h3>
            <p class="modal-desc">{{ item.description }}</p>

            <div class="modal-meta">
              @if (contentService.showServing()) {
                <div class="meta-item"><span class="meta-label">Serving</span><span>{{ item.serving }}</span></div>
              }
              @if (contentService.showQuantity()) {
                <div class="meta-item"><span class="meta-label">Quantity</span><span>{{ item.quantity }}</span></div>
              }
              <div class="meta-item"><span class="meta-label">Spice Level</span><span class="spice-level" [attr.data-level]="item.spice_level">{{ item.spice_level }}</span></div>
            </div>

            @if (item.ingredients) {
              <div class="modal-ingredients">
                <h4>Ingredients</h4>
                <p>{{ item.ingredients }}</p>
              </div>
            }

            @if (contentService.showPrices() && item.price) {
              <div class="modal-price">
                <span class="price-symbol">&#8377;</span>{{ item.price }}
              </div>
            }
          </div>
        </div>
      </div>
    }
  `,
  styleUrl: './menu-modal.css',
})
export class MenuModalComponent {
  @Input() item: MenuItem | null = null;
  @Output() close = new EventEmitter<void>();
  contentService = inject(ContentService);

  @HostListener('document:keydown.escape')
  onEscape(): void { this.close.emit(); }
}
