import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ContentService } from '../../../core/services/content.service';

@Component({
  selector: 'app-todays-special-strip',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './todays-special-strip.html',
  styleUrl: './todays-special-strip.css',
})
export class TodaysSpecialStripComponent {
  private contentService = inject(ContentService);
  specials = this.contentService.todaysSpecials;
}
