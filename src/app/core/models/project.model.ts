export interface Project {
  number: string;
  title: string;
  eyebrow: string;
  description: string;
  role: string;
  outcome: string;
  technologies: string[];
  image: string;
  imageAlt: string;
  url?: string;
  accent: string;
  isFuture?: boolean;
}
