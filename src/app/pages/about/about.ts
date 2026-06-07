import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScrollAnimateDirective } from '../../core/directives/scroll-animate.directive';
import { SeoService } from '../../core/services/seo.service';

@Component({
  selector: 'app-about-page',
  standalone: true,
  imports: [CommonModule, ScrollAnimateDirective],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class AboutPageComponent implements OnInit {
  private seo = inject(SeoService);

  timeline = [
    { year: 'The Beginning', desc: 'Founded with a vision to serve authentic Andhra cuisine to families in Rajahmundry, Sri Devi opened its doors with a small menu and big ambitions.' },
    { year: 'Growing Roots', desc: 'Word spread quickly. Our commitment to quality ingredients and traditional recipes attracted a loyal community of food lovers from across the city.' },
    { year: 'The Expansion', desc: 'We expanded our space and menu, adding a dedicated tandoor section, private dining area, and an extended family-style seating arrangement.' },
    { year: 'Today', desc: 'Sri Devi Family Restaurant stands as a beloved culinary landmark in Lalacheruvu, known for its biryanis, Andhra specials, and unwavering hospitality.' },
  ];

  ngOnInit(): void {
    this.seo.updateMeta({ title: 'About Us', description: 'Discover the story of Sri Devi Family Restaurant — a journey rooted in tradition, family values, and the authentic flavors of Andhra Pradesh.' });
  }
}
