import { isPlatformBrowser } from '@angular/common';
import { AfterViewInit, Component, ElementRef, Inject, OnDestroy, PLATFORM_ID, ViewChild } from '@angular/core';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
  gsap.registerPlugin(ScrollTrigger);
}

interface SkillGroup {
  label: string;
  description: string;
  skills: string[];
}

@Component({
  selector: 'app-skills',
  standalone: true,
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.scss'
})
export class SkillsComponent implements AfterViewInit, OnDestroy {
  @ViewChild('skillsSection', { static: true }) private readonly skillsSection!: ElementRef<HTMLElement>;

  protected readonly skillGroups: SkillGroup[] = [
    {
      label: 'Commerce',
      description: 'Where the strongest experience lives.',
      skills: ['Shopify', 'Shopify Liquid']
    },
    {
      label: 'Frontend',
      description: 'Interfaces that feel clear and considered.',
      skills: ['HTML', 'CSS / SCSS', 'JavaScript', 'TypeScript', 'Angular', 'GSAP']
    },
    {
      label: 'Full-stack & craft',
      description: 'The system behind the experience.',
      skills: ['Node.js', 'Express.js', 'MongoDB', 'Git']
    }
  ];

  private animationContext?: gsap.Context;

  constructor(@Inject(PLATFORM_ID) private readonly platformId: object) {}

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId) || typeof window.matchMedia !== 'function' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const section = this.skillsSection.nativeElement;

    this.animationContext = gsap.context(() => {
      const groups = section.querySelectorAll<HTMLElement>('[data-skill-group]');
      const mark = section.querySelector<HTMLElement>('[data-skills-mark]');

      if (!groups.length) {
        return;
      }

      groups.forEach((group, index) => {
        gsap.from(group, {
          y: 28,
          opacity: 0,
          duration: 0.7,
          delay: index * 0.08,
          ease: 'power3.out',
          scrollTrigger: { trigger: group, start: 'top 88%', once: true }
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