import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ContentService } from '../../../core/services/content.service';
import { ScrollAnimateDirective } from '../../../core/directives/scroll-animate.directive';

@Component({
  selector: 'app-experience-section',
  standalone: true,
  imports: [CommonModule, ScrollAnimateDirective],
  templateUrl: './experience-section.html',
  styleUrl: './experience-section.css',
})
export class ExperienceSectionComponent {
  private contentService = inject(ContentService);
  items = this.contentService.experienceItems;
}
