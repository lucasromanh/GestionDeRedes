
export enum UserRole {
  OWNER = 'OWNER',
  EDITOR = 'EDITOR'
}

export interface User {
  id: string;
  name: string;
  role: UserRole;
}

export enum ContentStatus {
  IDEA = 'Idea',
  BRIEF = 'Brief',
  PRODUCTION = 'En producción',
  REVIEW = 'En revisión',
  APPROVED = 'Aprobado',
  SCHEDULED = 'Programado',
  PUBLISHED = 'Publicado',
  MEASURED = 'Medido'
}

export enum ContentFormat {
  POST = 'Post',
  CAROUSEL = 'Carrusel',
  STORY = 'Story',
  REEL = 'Reel'
}

export interface Campaign {
  id: string;
  brandId: string;
  name: string;
  objective: string;
  startDate: string;
  endDate: string;
  focus: string;
  status: 'active' | 'completed' | 'planned';
  budget?: string;
}

export interface ContentPiece {
  id: string;
  brandId: string;
  title: string;
  format: ContentFormat;
  pillar: string;
  status: ContentStatus;
  copy: string;
  variants?: { short: string; medium: string; long: string };
  hashtags: string[];
  cta: string;
  assets: string[];
  imagePreview?: string;
  assetMimeType?: string;
  script?: string;
  slides?: string[];
  evidence?: string;
  complianceFlags: string[];
  approvedBy?: string;
  scheduledDate: string;
  campaignId?: string;
}

export interface BrandSettings {
  id: string;
  name: string;
  businessCategory: string;
  city: string;
  tone: string;
  address: string;
  phone: string;
  whatsapp: string;
  prohibitedWords: string[];
  pillars: string[];
  defaultDisclaimers: {
    health: string;
    promo: string;
    meds: string;
  };
}

export interface Interaction {
  id: string;
  brandId: string;
  user: string;
  text: string;
  reply: string;
  loading: boolean;
}
