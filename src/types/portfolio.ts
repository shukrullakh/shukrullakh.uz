export type Locale = 'uz' | 'en';

export type LocalizedText = {
  uz: string;
  en: string;
};

export type ExternalLink = {
  label: string;
  href: string;
  handle?: string;
  platform?: string;
};

export type MediaAsset = {
  src?: string;
  alt: LocalizedText;
  status: 'placeholder' | 'approved';
};

export type Profile = {
  name: string;
  displayName: string;
  wordmark: string;
  logoUrl?: string;
  role: LocalizedText;
  location: LocalizedText;
  shortBio: LocalizedText;
  portrait: MediaAsset;
  email: string | null; // null until verified public email is supplied
  socialLinks: ExternalLink[];
};

export type ProjectStatus = 'active' | 'shipped' | 'paused' | 'concept' | 'pending';

export type Project = {
  slug: string;
  number: string;
  name: string;
  localizedName?: LocalizedText;
  eyebrow: LocalizedText;
  summary: LocalizedText;
  status: ProjectStatus;
  statusLabel: LocalizedText;
  featured: boolean;
  role: LocalizedText;
  period?: string;
  tags: string[];
  artTone: '1' | '2' | '3';
  coverImage?: MediaAsset;
  links: ExternalLink[];
  caseStudy: {
    context: LocalizedText;
    problem: LocalizedText;
    approach: LocalizedText;
    contribution: LocalizedText;
    outcome: LocalizedText;
  };
};

export type SkillCategory = 'languages' | 'frontend' | 'backend' | 'tools' | 'other';
export type SkillState = 'learning' | 'active' | 'experienced';

export type Skill = {
  mark: string;
  name: LocalizedText;
  category: SkillCategory;
  stateLabel: LocalizedText;
  state: SkillState;
  evidence?: string;
};

export type JourneyItem = {
  id: string;
  dateLabel: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
};

export type Achievement = {
  id: string;
  title: LocalizedText;
  issuer?: string;
  dateLabel?: string;
  description?: LocalizedText;
  link?: string;
};

export type NavItem = {
  id: string;
  labelKey: 'navHome' | 'navProjects' | 'navAbout' | 'navContact';
  to: string;
};
