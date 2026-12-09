import type { ResponsiveImageConfig } from '../components/OptimizedImage';

export type BlogCluster =
  | 'TikTok Research'
  | 'VPN for Creators'
  | 'TikTok Strategy'
  | 'Android VPN';

export interface BlogSummary {
  slug: string;
  title: string;
  description: string;
  publishedDate: string;
  author?: string;
  readTime: string;
  cluster: BlogCluster;
  formatLabel: string;
  coverImage?: ResponsiveImageConfig;
}

export interface BlogSection {
  heading?: string;
  paragraphs: string[];
  bullets?: string[];
  numbered?: string[];
  afterParagraphs?: string[];
  image?: ResponsiveImageConfig;
}

export interface BlogFaqItem {
  question: string;
  answer: string;
}

export interface BlogPost extends BlogSummary {
  keyTakeaways?: string[];
  introParagraphs?: string[];
  sections: BlogSection[];
  faqs?: BlogFaqItem[];
  relatedSlugs?: string[];
}
