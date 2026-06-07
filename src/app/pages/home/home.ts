import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeroSliderComponent } from '../../shared/components/hero-slider/hero-slider';
import { TodaysSpecialStripComponent } from '../../shared/components/todays-special-strip/todays-special-strip';
import { IntroSectionComponent } from './components/intro-section/intro-section';
import { FeaturedScrollComponent } from '../../shared/components/featured-scroll/featured-scroll';
import { MenuPortalComponent } from '../../shared/components/menu-portal/menu-portal';
import { ExperienceSectionComponent } from '../../shared/components/experience-section/experience-section';
import { GalleryPreviewComponent } from '../../shared/components/gallery-preview/gallery-preview';
import { ReviewSliderComponent } from '../../shared/components/review-slider/review-slider';
import { CtaSectionComponent } from '../../shared/components/cta-section/cta-section';
import { SeoService } from '../../core/services/seo.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    HeroSliderComponent,
    TodaysSpecialStripComponent,
    IntroSectionComponent,
    FeaturedScrollComponent,
    MenuPortalComponent,
    ExperienceSectionComponent,
    GalleryPreviewComponent,
    ReviewSliderComponent,
    CtaSectionComponent,
  ],
  template: `
    <app-hero-slider />
    <app-todays-special-strip />
    <app-intro-section />
    <app-featured-scroll />
    <app-menu-portal />
    <app-experience-section />
    <app-gallery-preview />
    <app-review-slider />
    <app-cta-section />
  `,
})
export class HomeComponent implements OnInit {
  private seo = inject(SeoService);

  ngOnInit(): void {
    this.seo.updateMeta({
      title: 'Home',
      description: 'Sri Devi Family Restaurant - Where Tradition Meets Taste. Authentic Indian cuisine, biryanis, tandoor specials, and Andhra delicacies in Rajahmundry.',
    });
    this.seo.injectRestaurantSchema();
  }
}
