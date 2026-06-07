import { Directive, ElementRef, Input, AfterViewInit, OnDestroy, inject, NgZone } from '@angular/core';
import { AnimationService, AnimationType } from '../services/animation.service';

@Directive({
  selector: '[scrollAnimate]',
  standalone: true,
})
export class ScrollAnimateDirective implements AfterViewInit, OnDestroy {
  @Input('scrollAnimate') animationType: AnimationType = 'fadeUp';
  @Input() animDelay = 0;
  @Input() animDuration = 0.7;
  @Input() animThreshold = 0.15;

  private animService = inject(AnimationService);
  private el = inject(ElementRef);

  ngAfterViewInit(): void {
    const element = this.el.nativeElement as HTMLElement;
    element.style.opacity = '0';

    this.animService.observeIntersection(
      element,
      () => {
        const config = { delay: this.animDelay / 1000, duration: this.animDuration };
        switch (this.animationType) {
          case 'fadeIn': this.animService.fadeIn(element, config); break;
          case 'fadeUp': this.animService.fadeUp(element, config); break;
          case 'fadeDown': this.animService.fadeDown(element, config); break;
          case 'scaleIn': this.animService.scaleIn(element, config); break;
          default: this.animService.fadeUp(element, config); break;
        }
      },
      this.animThreshold
    );
  }

  ngOnDestroy(): void {
    // Individual observers are cleaned up by AnimationService
  }
}
