export type Language = 'en' | 'ru';

export interface NavItem {
  id: string;
  label: string;
}

export interface CvLink {
  label: string;
  note: string;
  file: string;
}

export interface Metric {
  value: string;
  label: string;
}

export interface Fact {
  label: string;
  value: string;
}

export interface ExpertiseItem {
  number: string;
  kicker: string;
  title: string;
  description: string;
  points: string[];
}

export interface Responsibility {
  title: string;
  description: string;
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface ToolGroup {
  label: string;
  items: string[];
}

export interface Degree {
  degree: string;
  field: string;
  school: string;
  period: string;
}

export interface LanguageLevel {
  name: string;
  level: string;
}

export interface ContactDetail {
  label: string;
  value: string;
  href: string;
}

export interface SiteContent {
  meta: {
    title: string;
    description: string;
    ogImageAlt: string;
  };
  ui: {
    skipToContent: string;
    mainNavigation: string;
    openMenu: string;
    closeMenu: string;
    menuTitle: string;
    navItems: NavItem[];
    languageLabel: string;
    switchToLight: string;
    switchToDark: string;
    brandMark: string;
    cvShort: string;
    copyEmail: string;
    copied: string;
    copyError: string;
    backToTop: string;
    opensInNewTab: string;
    profileCardLabel: string;
    metricsLabel: string;
  };
  cv: {
    primary: CvLink;
    alternate: CvLink;
  };
  hero: {
    eyebrow: string;
    firstName: string;
    lastName: string;
    headline: string;
    description: string;
    contactCta: string;
    location: string;
    report: {
      eyebrow: string;
      status: string;
      title: string;
      checks: string[];
      scopeLabel: string;
      scopeValue: string;
      scopeNote: string;
    };
    metrics: Metric[];
    metricsNote: string;
  };
  about: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    domainsLabel: string;
    domains: string[];
    factsTitle: string;
    facts: Fact[];
  };
  expertise: {
    eyebrow: string;
    title: string;
    intro: string;
    items: ExpertiseItem[];
  };
  experience: {
    eyebrow: string;
    title: string;
    intro: string;
    role: string;
    company: string;
    period: string;
    summary: string;
    responsibilities: Responsibility[];
    coreLabel: string;
    coreStack: string[];
  };
  skills: {
    eyebrow: string;
    title: string;
    intro: string;
    capabilitiesTitle: string;
    capabilities: SkillGroup[];
    toolsTitle: string;
    toolsIntro: string;
    toolGroups: ToolGroup[];
  };
  education: {
    eyebrow: string;
    title: string;
    degrees: Degree[];
    languagesTitle: string;
    languages: LanguageLevel[];
  };
  contact: {
    eyebrow: string;
    title: string;
    description: string;
    email: ContactDetail;
    phone: ContactDetail;
    linkedin: ContactDetail;
    location: {
      label: string;
      value: string;
    };
    note: string;
  };
  footer: {
    name: string;
    tagline: string;
  };
}
