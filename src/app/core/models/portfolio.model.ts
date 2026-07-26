export interface PortfolioContent {
  theme: {
    primary: string;
    primaryDark: string;
    accent?: string;
    defaultMode: 'dark' | 'light';
  };
  brand: {
    shortName: string;
    fullName: string;
    email: string;
  };
  hero: {
    availability: string;
    eyebrow: string;
    title: string;
    highlight: string;
    description: string;
    roles: string[];
    primaryButton: string;
    secondaryButton: string;
    imageUrl?: string;
    imageAlt?: string;
    stats: Array<{ value: string; label: string }>;
  };
  about: {
    kicker: string;
    heading: string;
    lead: string;
    paragraphs: string[];
    signature: string;
    cards: Array<{ icon: string; title: string; description: string; technologies: string }>;
  };
  education: {
    kicker: string;
    heading: string;
    intro: string;
    items: Array<{ period: string; degree: string; place: string; description: string }>;
  };
  skills: {
    kicker: string;
    heading: string;
    groups: Array<{ title: string; number: string; skills: string[] }>;
  };
  work: {
    kicker: string;
    heading: string;
    items: Array<{ period: string; role: string; company: string; description: string; tags: string[] }>;
  };
  projects: {
    kicker: string;
    heading: string;
    intro: string;
    items: Array<{
      number: string;
      title: string;
      type: string;
      description: string;
      features: string[];
      technologies: string[];
      preview: 'store' | 'portfolio' | 'api';
      featured: boolean;
      liveUrl: string;
      codeUrl: string;
    }>;
  };
  cta: {
    kicker: string;
    heading: string;
    description: string;
    buttonText: string;
  };
  socials: {
    linkedin: string;
    github: string;
  };
}
