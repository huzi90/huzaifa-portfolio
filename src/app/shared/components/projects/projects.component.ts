import { isPlatformBrowser } from '@angular/common';
import { AfterViewInit, Component, ElementRef, Inject, OnDestroy, PLATFORM_ID, ViewChild } from '@angular/core';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Project } from '../../../core/models/project.model';

if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
  gsap.registerPlugin(ScrollTrigger);
}

@Component({
  selector: 'app-projects',
  standalone: true,
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss'
})
export class ProjectsComponent implements AfterViewInit, OnDestroy {
  @ViewChild('projectsSection', { static: true }) private readonly projectsSection!: ElementRef<HTMLElement>;

  protected readonly projects: Project[] = [
    {
      number: '01',
      title: 'Alara Jewelry',
      eyebrow: 'Ethical fine jewelry / Bozeman, MT',
      description: 'A considered Shopify storefront for distinctive jewelry, built around discovery, editorial storytelling and a confident custom shopping journey.',
      role: 'Custom Shopify theme development',
      outcome: 'Clearer product discovery through custom search, navigation and collection experiences.',
      technologies: ['Shopify', 'Liquid', 'JavaScript', 'CSS', 'Custom theme', 'Performance', 'Search / navigation'],
      image: 'https://alarajewelry.com/cdn/shop/files/Necklace_Pendant_flat_lay_edit.jpg?v=1751565411&width=1400',
      imageAlt: 'Jewelry pendant photographed on a dark surface for Alara Jewelry',
      url: 'https://alarajewelry.com/',
      accent: '#c9a976'
    },
    {
      number: '02',
      title: 'Primo Golf Apparel',
      eyebrow: 'Performance apparel / Shopify commerce',
      description: 'A performance-led commerce experience that brings product, movement and a golfer-first point of view into one fluid storefront.',
      role: 'Shopify storefront development',
      outcome: 'A sharper product-led storefront built for browsing, merchandising and performance.',
      technologies: ['Shopify', 'Liquid', 'JavaScript', 'Performance'],
      image: 'https://primogolfapparel.com/cdn/shop/files/Primo_Home_Fabric_Image_9904050a-fb6e-412b-adac-692843419e41.jpg?v=1776194776&width=2000',
      imageAlt: 'Performance fabric detail from Primo Golf Apparel',
      url: 'https://primogolfapparel.com/',
      accent: '#8795a1'
    },
    {
      number: '03',
      title: 'ÜNI Performance',
      eyebrow: 'Performance footwear / Designed for long shifts',
      description: 'A direct-to-consumer experience for nurses and everyday performers, balancing technical product education with a clean, high-conversion path to purchase.',
      role: 'Shopify theme implementation',
      outcome: 'Technical product storytelling translated into a clearer path to purchase.',
      technologies: ['Shopify', 'Liquid', 'JavaScript', 'CSS'],
      image: 'https://www.uni-performance.com/cdn/shop/files/Untitled_design_3_80b40824-f715-473a-8366-d4d4a04148c7.png?v=1788298638&width=1400',
      imageAlt: 'ÜNI Performance footwear product image',
      url: 'https://www.uni-performance.com/',
      accent: '#e1b4a0'
    },
    {
      number: '04',
      title: 'E-Commerence',
      eyebrow: 'Full-stack e-commerce / Angular MEAN stack',
      description: 'A complete e-commerce experience with a dynamic storefront and full-stack architecture, moving the portfolio beyond themes into deployed product development.',
      role: 'Angular and MEAN stack development',
      outcome: 'A live, end-to-end commerce application built and deployed for real browsing and shopping.',
      technologies: ['Angular', 'TypeScript', 'Node.js', 'Express', 'MongoDB'],
      image: '/e-commerence-project.png',
      imageAlt: 'E-Commerence collection storefront screenshot',
      url: 'https://e-commerence-psi.vercel.app/home',
      accent: '#b9d879'
    }
  ];

  private animationContext?: gsap.Context;

  constructor(@Inject(PLATFORM_ID) private readonly platformId: object) {}

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId) || typeof window.matchMedia !== 'function' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const section = this.projectsSection.nativeElement;

    this.animationContext = gsap.context(() => {
      const entries = gsap.utils.toArray<HTMLElement>('[data-project-entry]');

      entries.forEach((entry) => {
        const image = entry.querySelector<HTMLElement>('[data-project-image]');
        const copy = entry.querySelector<HTMLElement>('[data-project-copy]');
        const number = entry.querySelector<HTMLElement>('[data-project-number]');
        const link = entry.querySelector<HTMLElement>('[data-project-link]');

        if (!image || !copy || !number || !link) {
          return;
        }

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: entry,
            start: 'top 82%',
            end: 'bottom 18%',
            scrub: 0.65
          }
        });

        timeline
          .from(image, { clipPath: 'inset(12% 0 12% 0)', scale: 1.1, duration: 1.1, ease: 'power2.out' }, 0)
          .from(copy, { y: 34, opacity: 0, duration: 0.75, ease: 'power3.out' }, 0.08)
          .from(number, { x: -24, opacity: 0, duration: 0.65, ease: 'power3.out' }, 0.12)
          .from(link, { y: 14, opacity: 0, duration: 0.55, ease: 'power3.out' }, 0.2)
          .to(image, { yPercent: -4, duration: 1.1 }, 0);
      });
    }, section);
  }

  ngOnDestroy(): void {
    this.animationContext?.revert();
  }
}