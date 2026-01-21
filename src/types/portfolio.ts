// Portfolio Data Types

export interface Meta {
  title: string;
  description: string;
  favicon: string;
}

export interface CTA {
  text: string;
  link: string;
}

export interface Stat {
  label: string;
  value: string;
}

export interface Education {
  degree: string;
  field: string;
  institution: string;
  year: string;
}

export interface Hero {
  greeting: string;
  name: string;
  title: string;
  tagline: string;
  image: string;
  bio: string[];
  education: Education[];
  stats: Stat[];
  resumeLink: string;
  cta: {
    primary: CTA;
    secondary: CTA;
  };
}

export interface About {
  image: string;
  bio: string[];
  stats: Stat[];
  resumeLink: string;
}

export interface SkillCategory {
  name: string;
  items: string[];
}

export interface Skills {
  categories: SkillCategory[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  tags: string[];
  category: string;
  liveUrl: string;
  githubUrl: string;
  featured: boolean;
}

export interface Experience {
  id: string;
  company: string;
  logo: string;
  role: string;
  period: string;
  description: string;
  highlights: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  quote: string;
}

export interface Contact {
  email: string;
  location: string;
  availability: string;
  formEndpoint: string;
}

export interface Social {
  platform: string;
  url: string;
  icon: string;
}

export interface Footer {
  copyright: string;
  tagline: string;
}

export interface PortfolioData {
  meta: Meta;
  hero: Hero;
  about: About;
  skills: Skills;
  projects: Project[];
  experience: Experience[];
  testimonials: Testimonial[];
  contact: Contact;
  social: Social[];
  footer: Footer;
}
