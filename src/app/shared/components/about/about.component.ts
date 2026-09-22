import { isPlatformBrowser } from '@angular/common';
import { AfterViewInit, Component, ElementRef, Inject, OnDestroy, PLATFORM_ID, ViewChild } from '@angular/core';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
  gsap.registerPlugin(ScrollTrigger);
}

@Component({
  selector: 'app-about',
  standalone: true,
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss'
})
export class AboutComponent implements AfterViewInit, OnDestroy {
  @ViewChild('aboutSection', { static: true }) private readonly aboutSection!: ElementRef<HTMLElement>;

  private animationContext?: gsap.Context;

  constructor(@Inject(PLATFORM_ID) private readonly platformId: object) {}

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId) || typeof window.matchMedia !== 'function' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const section = this.aboutSection.nativeElement;

    this.animationContext = gsap.context(() => {
      const build = section.querySelector<HTMLElement>('[data-about-build]');
      const digital = section.querySelector<HTMLElement>('[data-about-digital]');
      const experiences = section.querySelector<HTMLElement>('[data-about-experiences]');
      const paragraph = section.querySelector<HTMLElement>('[data-about-copy]');
      const detail = section.querySelector<HTMLElement>('[data-about-detail]');

      if (!build || !digital || !experiences || !paragraph || !detail) {
        return;
      }

      const timeline = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: section,
          start: 'top 72%',
          end: 'top 14%',
          scrub: 0.65
        }
      });

      timeline
        .from(build, { yPercent: 105, opacity: 0, duration: 0.7 }, 0)
        .from(digital, { xPercent: 18, opacity: 0, duration: 0.7 }, 0.14)
        .from(experiences, { clipPath: 'inset(0 100% 0 0)', opacity: 0, duration: 0.7 }, 0.28)
        .from(paragraph, { y: 24, opacity: 0, duration: 0.45 }, 0.48)
        .to(detail, { yPercent: -12, duration: 0.7 }, 0);
    }, section);
  }

  ngOnDestroy(): void {
    this.animationContext?.revert();
  }
}