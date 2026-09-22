import { isPlatformBrowser } from '@angular/common';
import { AfterViewInit, Component, ElementRef, Inject, OnDestroy, PLATFORM_ID, ViewChild } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AboutComponent } from './shared/components/about/about.component';
import { SkillsComponent } from './shared/components/skills/skills.component';
import { ProjectsComponent } from './shared/components/projects/projects.component';
import { ShopifyExpertiseComponent } from './shared/components/shopify-expertise/shopify-expertise.component';
import { PricingComponent } from './shared/components/pricing/pricing.component';
import { SiteFooterComponent } from './shared/components/site-footer/site-footer.component';

if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
  gsap.registerPlugin(ScrollTrigger);
}

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, AboutComponent, SkillsComponent, ProjectsComponent, ShopifyExpertiseComponent, PricingComponent, SiteFooterComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements AfterViewInit, OnDestroy {
  @ViewChild('heroRoot', { static: true }) private readonly heroRoot!: ElementRef<HTMLElement>;
  @ViewChild('cursor', { static: true }) private readonly cursor!: ElementRef<HTMLElement>;

  private animationContext?: gsap.Context;
  private removePointerListener?: () => void;

  constructor(@Inject(PLATFORM_ID) private readonly platformId: object) {}

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId) || typeof window.matchMedia !== 'function') return;
    const root = this.heroRoot.nativeElement;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    this.animationContext = gsap.context(() => {
      const names = root.querySelectorAll('[data-reveal="name"]');
      const nav = root.querySelector('[data-reveal="nav"]');
      const portrait = root.querySelector('[data-reveal="portrait"]');
      const hero = root.querySelector('.hero');
      const decorativeElements = root.querySelectorAll<HTMLElement>('[data-parallax]');

      gsap.from(names, { yPercent: 110, duration: 1.05, stagger: 0.1, delay: 0.1, ease: 'power3.out' });
      gsap.from(root.querySelectorAll('[data-reveal="kicker"], [data-reveal="role"], [data-reveal="footer"]'), { y: 22, opacity: 0, duration: 0.8, stagger: 0.08, delay: 0.38, ease: 'power3.out' });
      gsap.from(nav, { y: -16, opacity: 0, duration: 0.8, delay: 0.7, ease: 'power3.out' });
      gsap.from(portrait, { clipPath: 'inset(100% 0 0 0)', y: 32, scale: 1.06, opacity: 0, duration: 1.15, delay: 0.22, ease: 'power3.out' });
      gsap.to(root.querySelector('.hero-grid'), { yPercent: 10, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: 0.8 } });
      gsap.to(root.querySelector('.hero-content'), { yPercent: -12, opacity: 0.2, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: 0.8 } });

      const moveX = gsap.quickTo(this.cursor.nativeElement, 'x', { duration: 0.45, ease: 'power3.out' });
      const moveY = gsap.quickTo(this.cursor.nativeElement, 'y', { duration: 0.45, ease: 'power3.out' });
      const handlePointerMove = (event: PointerEvent) => {
        moveX(event.clientX);
        moveY(event.clientY);
        decorativeElements.forEach((element) => {
          const amount = Number(element.dataset['parallax'] ?? 0);
          gsap.to(element, { x: (event.clientX / window.innerWidth - 0.5) * amount, y: (event.clientY / window.innerHeight - 0.5) * amount, duration: 1.2, ease: 'power2.out', overwrite: true });
        });
      };
      document.addEventListener('pointermove', handlePointerMove, { passive: true });
      this.removePointerListener = () => document.removeEventListener('pointermove', handlePointerMove);
    }, root);
  }

  ngOnDestroy(): void {
    this.removePointerListener?.();
    this.animationContext?.revert();
  }
}
