import { Injectable, NgZone, inject } from '@angular/core';
import { animate, spring } from 'motion';

export type AnimationType = 'fadeIn' | 'fadeUp' | 'fadeDown' | 'fadeLeft' | 'fadeRight' | 'scaleIn' | 'slideUp';

interface AnimationConfig {
  duration?: number;
  delay?: number;
  easing?: string;
}

@Injectable({ providedIn: 'root' })
export class AnimationService {
  private ngZone = inject(NgZone);
  private observers: IntersectionObserver[] = [];

  fadeIn(element: HTMLElement, config: AnimationConfig = {}): void {
    this.ngZone.runOutsideAngular(() => {
      animate(element,
        { opacity: [0, 1] } as any,
        { duration: config.duration || 0.6, delay: config.delay || 0, ease: [0.22, 1, 0.36, 1] } as any
      );
    });
  }

  fadeUp(element: HTMLElement, config: AnimationConfig = {}): void {
    this.ngZone.runOutsideAngular(() => {
      animate(element,
        { opacity: [0, 1], transform: ['translateY(40px)', 'translateY(0px)'] } as any,
        { duration: config.duration || 0.7, delay: config.delay || 0, ease: [0.22, 1, 0.36, 1] } as any
      );
    });
  }

  fadeDown(element: HTMLElement, config: AnimationConfig = {}): void {
    this.ngZone.runOutsideAngular(() => {
      animate(element,
        { opacity: [0, 1], transform: ['translateY(-40px)', 'translateY(0px)'] } as any,
        { duration: config.duration || 0.7, delay: config.delay || 0, ease: [0.22, 1, 0.36, 1] } as any
      );
    });
  }

  scaleIn(element: HTMLElement, config: AnimationConfig = {}): void {
    this.ngZone.runOutsideAngular(() => {
      animate(element,
        { opacity: [0, 1], transform: ['scale(0.85)', 'scale(1)'] } as any,
        { duration: config.duration || 0.5, delay: config.delay || 0, ease: [0.22, 1, 0.36, 1] } as any
      );
    });
  }

  scaleOut(element: HTMLElement, config: AnimationConfig = {}): void {
    this.ngZone.runOutsideAngular(() => {
      animate(element,
        { opacity: [1, 0], transform: ['scale(1)', 'scale(0.85)'] } as any,
        { duration: config.duration || 0.3, delay: config.delay || 0, ease: [0.22, 1, 0.36, 1] } as any
      );
    });
  }

  staggerChildren(parent: HTMLElement, selector: string, config: AnimationConfig = {}): void {
    this.ngZone.runOutsideAngular(() => {
      const children = parent.querySelectorAll(selector);
      children.forEach((child, index) => {
        animate(child as HTMLElement,
          { opacity: [0, 1], transform: ['translateY(30px)', 'translateY(0px)'] } as any,
          { duration: config.duration || 0.6, delay: (config.delay || 0) + index * 0.1, ease: [0.22, 1, 0.36, 1] } as any
        );
      });
    });
  }

  crossfade(outElement: HTMLElement, inElement: HTMLElement, duration = 0.8): void {
    this.ngZone.runOutsideAngular(() => {
      animate(outElement, { opacity: [1, 0] } as any, { duration, ease: [0.22, 1, 0.36, 1] } as any);
      animate(inElement, { opacity: [0, 1] } as any, { duration, ease: [0.22, 1, 0.36, 1] } as any);
    });
  }

  observeIntersection(element: HTMLElement, callback: () => void, threshold = 0.15): void {
    this.ngZone.runOutsideAngular(() => {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              callback();
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold, rootMargin: '0px 0px -50px 0px' }
      );
      observer.observe(element);
      this.observers.push(observer);
    });
  }

  destroyObservers(): void {
    this.observers.forEach(o => o.disconnect());
    this.observers = [];
  }
}
