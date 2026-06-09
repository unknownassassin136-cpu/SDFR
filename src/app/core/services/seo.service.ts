import { Injectable, inject, effect, signal } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { DOCUMENT } from '@angular/common';
import { ContentService } from './content.service';

interface SeoConfig {
  title: string;
  description: string;
  url?: string;
  image?: string;
}

@Injectable({ providedIn: 'root' })
export class SeoService {
  private meta = inject(Meta);
  private title = inject(Title);
  private document = inject(DOCUMENT);
  private contentService = inject(ContentService);
  private currentConfig = signal<SeoConfig | null>(null);

  constructor() {
    effect(() => {
      const config = this.currentConfig();
      if (!config) return;

      const brand = this.contentService.brandSettings();
      // Fallback to default name if not yet loaded
      const restaurantName = brand.restaurant_name || 'Sri Devi Family Restaurant';
      const fullTitle = `${config.title} | ${restaurantName}`;

      this.title.setTitle(fullTitle);

      this.meta.updateTag({ name: 'description', content: config.description });
      this.meta.updateTag({ property: 'og:title', content: fullTitle });
      this.meta.updateTag({ property: 'og:description', content: config.description });
      this.meta.updateTag({ property: 'og:type', content: 'website' });
      this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
      this.meta.updateTag({ name: 'twitter:title', content: fullTitle });
      this.meta.updateTag({ name: 'twitter:description', content: config.description });

      if (config.image) {
        this.meta.updateTag({ property: 'og:image', content: config.image });
        this.meta.updateTag({ name: 'twitter:image', content: config.image });
      }

      if (config.url) {
        this.meta.updateTag({ property: 'og:url', content: config.url });
      }
    });
  }

  updateMeta(config: SeoConfig): void {
    this.currentConfig.set(config);
  }

  injectRestaurantSchema(): void {
    const brand = this.contentService.brandSettings();
    const schema = {
      '@context': 'https://schema.org',
      '@type': 'Restaurant',
      'name': brand.restaurant_name,
      'description': brand.tagline,
      'address': {
        '@type': 'PostalAddress',
        'streetAddress': 'Beside Royal Oak Furniture, Lalacheruvu',
        'addressLocality': 'Rajahmundry',
        'addressRegion': 'Andhra Pradesh',
        'postalCode': '533105',
        'addressCountry': 'IN',
      },
      'telephone': `+91${brand.phone}`,
      'servesCuisine': ['Indian', 'Andhra', 'Biryani', 'Tandoor'],
      'priceRange': '$$',
      'openingHours': brand.opening_hours,
    };

    const existingScript = this.document.querySelector('script[type="application/ld+json"]');
    if (existingScript) {
      existingScript.textContent = JSON.stringify(schema);
    } else {
      const script = this.document.createElement('script');
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(schema);
      this.document.head.appendChild(script);
    }
  }
}
