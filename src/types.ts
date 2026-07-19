export type Language = 'en' | 'fi';
export type Theme = 'light' | 'dark';

export type Page =
  | 'home'
  | 'about'
  | 'services'
  | 'portfolio'
  | 'industries'
  | 'pricing'
  | 'blog'
  | 'faq'
  | 'contact';

export interface Service {
  id: string;
  titleEn: string;
  titleFi: string;
  descriptionEn: string;
  descriptionFi: string;
  icon: string; // Lucide icon name
  category: 'web' | 'seo' | 'ai' | 'marketing' | 'maintenance' | 'ads';
}

export interface Project {
  id: string;
  titleEn: string;
  titleFi: string;
  category: 'web' | 'ecommerce' | 'seo' | 'ai' | 'marketing';
  descriptionEn: string;
  descriptionFi: string;
  image: string;
  tech: string[];
  resultsEn: string;
  resultsFi: string;
  clientEn: string;
  clientFi: string;
}

export interface BlogPost {
  id: string;
  titleEn: string;
  titleFi: string;
  summaryEn: string;
  summaryFi: string;
  contentEn: string;
  contentFi: string;
  categoryEn: string;
  categoryFi: string;
  date: string;
  readTimeEn: string;
  readTimeFi: string;
  image: string;
}

export interface FAQItem {
  id: string;
  questionEn: string;
  questionFi: string;
  answerEn: string;
  answerFi: string;
}

export interface ConsultationBooking {
  name: string;
  email: string;
  company: string;
  service: string;
  budget: string;
  message: string;
  date: string;
}
