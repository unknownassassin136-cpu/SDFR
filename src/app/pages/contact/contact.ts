import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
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
  brand = this.contentService.brandSettings;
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
