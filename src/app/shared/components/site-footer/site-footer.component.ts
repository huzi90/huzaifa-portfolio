import { isPlatformBrowser } from '@angular/common';
import { AfterViewInit, Component, ElementRef, Inject, OnDestroy, PLATFORM_ID, ViewChild } from '@angular/core';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
  gsap.registerPlugin(ScrollTrigger);
}

@Component({
  selector: 'app-site-footer',
  standalone: true,
  templateUrl: './site-footer.component.html',
  styleUrl: './site-footer.component.scss'
})
export class SiteFooterComponent implements AfterViewInit, OnDestroy {
  @ViewChild('footer', { static: true }) private readonly footer!: ElementRef<HTMLElement>;

  protected readonly currentYear = new Date().getFullYear();

  private animationContext?: gsap.Context;

  constructor(@Inject(PLATFORM_ID) private readonly platformId: object) {}

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId) || typeof window.matchMedia !== 'function' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    this.animationContext = gsap.context(() => {
      gsap.from(this.footer.nativeElement.querySelectorAll('[data-footer-reveal]'), {
        y: 28,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: { trigger: this.footer.nativeElement, start: 'top 82%', once: true }
      });
    }, this.footer.nativeElement);
  }

  ngOnDestroy(): void {
    this.animationContext?.revert();
  }
}