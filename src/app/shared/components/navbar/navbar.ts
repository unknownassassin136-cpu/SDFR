import { Component, inject, signal, HostListener, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ContentService } from '../../../core/services/content.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class NavbarComponent implements OnInit {
  contentService = inject(ContentService);
  brand = this.contentService.brandSettings;
  isScrolled = signal(false);
  isMobileOpen = signal(false);

  navLinks = [
    { label: 'Home', route: '/' },
    { label: 'Menu', route: '/menu' },
    { label: 'Gallery', route: '/gallery' },
    { label: 'About', route: '/about' },
    { label: 'Contact', route: '/contact' },
  ];

  ngOnInit(): void {}

  @HostListener('window:scroll')
  onScroll(): void {
    this.isScrolled.set(window.scrollY > 80);
  }

  toggleMobile(): void {
    this.isMobileOpen.update(v => !v);
    document.body.style.overflow = this.isMobileOpen() ? 'hidden' : '';
  }

  closeMobile(): void {
    this.isMobileOpen.set(false);
    document.body.style.overflow = '';
  }
}
