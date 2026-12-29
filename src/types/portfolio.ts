export type Language = 'en' | 'ar';

export type PageRoute =
  | 'home'
  | 'about'
  | 'journey'
  | 'digital'
  | 'projects'
  | 'studio'
  | 'skills'
  | 'vision'
  | 'contact'
  | 'admin'
  | 'not-found';

export type ProjectCategory =
  | 'web'
  | 'ecommerce'
  | 'ai'
  | 'digital-products'
  | 'creative'
  | 'future-ideas';

export type ProjectStatus = 'Idea' | 'In Development' | 'Launched';

export type StudioCategory =
  | 'field-media'
  | 'cameraman'
  | 'digital-design'
  | 'apparel'
  | 'branding'
  | 'moroccan-geometry'
  | 'poetry';

export type SkillGroup = 'professional' | 'digital' | 'exploration';

export interface SiteProfile {
  fullNameEn: string;
  fullNameAr: string;
  sloganEn: string;
  sloganAr: string;
  heroTitleEn: string;
  heroTitleAr: string;
  heroSubtitleEn: string;
  heroSubtitleAr: string;
  aboutTitleEn: string;
  aboutTitleAr: string;
  aboutBioEn: string;
  aboutBioAr: string;
  quoteEn: string;
  quoteAr: string;
  locationEn: string;
  locationAr: string;
  cvUrlEn: string;
  cvUrlAr: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  roleEn: string;
  roleAr: string;
  durationEn: string;
  durationAr: string;
  periodLabelEn: string;
  periodLabelAr: string;
  summaryEn: string;
  summaryAr: string;
  sectorEn: string;
  sectorAr: string;
  order: number;
}

export interface ProjectItem {
  id: string;
  slug: string;
  name: string;
  category: ProjectCategory;
  status: ProjectStatus;
  domainLabelEn: string;
  domainLabelAr: string;
  summaryEn: string;
  summaryAr: string;
  detailsEn: string;
  detailsAr: string;
  url: string;
  imageUrl: string;
  mockupKey: string;
  techStack: string[];
  featured: boolean;
  order: number;
}

export interface ProjectGalleryImage {
  src: string;
  titleEn: string;
  titleAr: string;
  captionEn: string;
  captionAr: string;
  orientation?: 'landscape' | 'portrait';
}

export interface StudioItem {
  id: string;
  titleEn: string;
  titleAr: string;
  category: StudioCategory;
  mediaType: 'image' | 'video' | 'text' | 'svg-study';
  mediaUrl: string;
  captionEn: string;
  captionAr: string;
  studyKey: string;
  featured: boolean;
  order: number;
}

export interface SkillItem {
  id: string;
  group: SkillGroup;
  labelEn: string;
  labelAr: string;
  noteEn: string;
  noteAr: string;
  order: number;
}

export interface SocialLink {
  id: string;
  platform: string;
  labelEn: string;
  labelAr: string;
  url: string;
  handle: string;
  visible: boolean;
  order: number;
}

export interface ContactMessage {
  id: string;
  senderName: string;
  senderEmail: string;
  subject: string;
  body: string;
  status: 'unread' | 'read' | 'archived';
  createdAt?: Date | null;
}

export type AnalyticsDevice = 'mobile' | 'desktop' | 'tablet';

export interface AnalyticsHit {
  id: string;
  day: string;
  path: string;
  device: AnalyticsDevice;
  lang: Language;
  referrer: string;
  isNewSession: boolean;
  createdAt?: Date | null;
}

export interface PortfolioData {
  profile: SiteProfile;
  experiences: ExperienceItem[];
  projects: ProjectItem[];
  studioItems: StudioItem[];
  skills: SkillItem[];
  socialLinks: SocialLink[];
}
