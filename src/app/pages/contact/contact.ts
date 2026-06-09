import { Component, inject, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DomSanitizer } from '@angular/platform-browser';
import { ContentService } from '../../core/services/content.service';
import { SeoService } from '../../core/services/seo.service';
import { ScrollAnimateDirective } from '../../core/directives/scroll-animate.directive';

@Component({
  selector: 'app-contact-page',
  standalone: true,
  imports: [CommonModule, ScrollAnimateDirective],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class ContactPageComponent implements OnInit {
  contentService = inject(ContentService);
  sanitizer = inject(DomSanitizer);
  brand = this.contentService.brandSettings;
  
  safeMapUrl = computed(() => {
    const url = this.brand().google_maps_url;
    return url ? this.sanitizer.bypassSecurityTrustResourceUrl(url) : null;
  });

  private seo = inject(SeoService);
  formSubmitted = signal(false);

  ngOnInit(): void {
    this.seo.updateMeta({ title: 'Contact Us', description: 'Get in touch with Sri Devi Family Restaurant. Visit us at Lalacheruvu, Rajahmundry. Call or WhatsApp for reservations.' });
  }

  onSubmit(event: Event): void {
    event.preventDefault();
    this.formSubmitted.set(true);
    setTimeout(() => this.formSubmitted.set(false), 4000);
  }
}
