import { isPlatformBrowser } from '@angular/common';
import { AfterViewInit, Component, ElementRef, Inject, OnDestroy, PLATFORM_ID, ViewChild } from '@angular/core';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExpertisePoint } from '../../../core/models/expertise.model';

if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
  gsap.registerPlugin(ScrollTrigger);
}

@Component({
  selector: 'app-shopify-expertise',
  standalone: true,
  templateUrl: './shopify-expertise.component.html',
  styleUrl: './shopify-expertise.component.scss'
})
export class ShopifyExpertiseComponent implements AfterViewInit, OnDestroy {
  @ViewChild('expertiseSection', { static: true }) private readonly expertiseSection!: ElementRef<HTMLElement>;

  protected readonly expertise: ExpertisePoint[] = [
    {
      number: '01',
      title: 'Custom storefronts',
      description: 'Purpose-built Shopify themes that give a brand room to be itself, from first impression to checkout.',
      tools: 'Liquid / HTML / SCSS'
    },
    {
      number: '02',
      title: 'Product discovery',
      description: 'Clearer search, navigation and collection journeys that help people find the right product without friction.',
      tools: 'JavaScript / Search / UX'
    },
    {
      number: '03',
      title: 'Performance systems',
      description: 'Lean frontends, considered media and focused interactions that keep a rich storefront feeling fast.',
      tools: 'Core Web Vitals / Optimization'
    },
    {
      number: '04',
      title: 'Conversion detail',
      description: 'Small decisions across merchandising, content and interaction that make the whole commerce experience work harder.',
      tools: 'Analytics / CRO / Iteration'
    }
  ];

  private animationContext?: gsap.Context;

  constructor(@Inject(PLATFORM_ID) private readonly platformId: object) {}

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId) || typeof window.matchMedia !== 'function' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const section = this.expertiseSection.nativeElement;

    this.animationContext = gsap.context(() => {
      const intro = section.querySelector<HTMLElement>('[data-expertise-intro]');
      const rows = section.querySelectorAll<HTMLElement>('[data-expertise-row]');
      const mark = section.querySelector<HTMLElement>('[data-expertise-mark]');

      gsap.from(intro, {
        y: 32,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: intro, start: 'top 82%', once: true }
      });

      rows.forEach((row, index) => {
        gsap.from(row, {
          y: 34,
          opacity: 0,
          duration: 0.7,
          delay: index * 0.06,
          ease: 'power3.out',
          scrollTrigger: { trigger: row, start: 'top 88%', once: true }
        });
      });

      gsap.to(mark, {
        yPercent: -18,
        ease: 'none',
        scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: 0.8 }
      });
    }, section);
  }

  ngOnDestroy(): void {
    this.animationContext?.revert();
  }
}