import { isPlatformBrowser } from '@angular/common';
import { AfterViewInit, Component, ElementRef, Inject, OnDestroy, PLATFORM_ID, ViewChild } from '@angular/core';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
  gsap.registerPlugin(ScrollTrigger);
}

interface PricingOption {
  number: string;
  name: string;
  price: string;
  description: string;
  scope: string;
}

@Component({
  selector: 'app-pricing',
  standalone: true,
  templateUrl: './pricing.component.html',
  styleUrl: './pricing.component.scss'
})
export class PricingComponent implements AfterViewInit, OnDestroy {
  @ViewChild('pricingSection', { static: true }) private readonly pricingSection!: ElementRef<HTMLElement>;

  protected readonly options: PricingOption[] = [
    {
      number: '01',
      name: 'Storefront refinement',
      price: 'From $600',
      description: 'Focused improvements for an existing Shopify store that needs more clarity, speed or conversion detail.',
      scope: 'Audit / UX / Liquid / Performance'
    },
    {
      number: '02',
      name: 'Custom Shopify build',
      price: 'From $1,500',
      description: 'A considered theme build for brands that need a distinctive storefront and a dependable commerce foundation.',
      scope: 'Strategy / Theme / Navigation / Launch'
    },
    {
      number: '03',
      name: 'Angular / MEAN product',
      price: 'Scoped together',
      description: 'A modern web application shaped around the product, API and delivery plan rather than a fixed template.',
      scope: 'Angular / Node.js / Express / MongoDB'
    }
  ];

  private animationContext?: gsap.Context;

  constructor(@Inject(PLATFORM_ID) private readonly platformId: object) {}

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId) || typeof window.matchMedia !== 'function' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const section = this.pricingSection.nativeElement;

    this.animationContext = gsap.context(() => {
      gsap.from(section.querySelectorAll('[data-pricing-reveal]'), {
        y: 30,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: { trigger: section, start: 'top 80%', once: true }
      });
    }, section);
  }

  ngOnDestroy(): void {
    this.animationContext?.revert();
  }
}