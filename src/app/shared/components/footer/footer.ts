import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ContentService } from '../../../core/services/content.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class FooterComponent {
  contentService = inject(ContentService);
  brand = this.contentService.brandSettings;
  currentYear = new Date().getFullYear();

  quickLinks = [
    { label: 'Home', route: '/' },
    { label: 'Our Menu', route: '/menu' },
    { label: 'Gallery', route: '/gallery' },
    { label: 'About Us', route: '/about' },
    { label: 'Contact', route: '/contact' },
  ];
}
