export type ProductCategory =
  | 'Kremesan Sapi & Otak'
  | 'Kremesan Ayam'
  | 'Kremesan Ikan'
  | 'Kremesan Abon';

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  price: number;
  priceFormatted: string;
  isDemoPrice: boolean;
  badge?: string;
  shortDesc: string;
  fullDesc: string;
  image: string;
  imageAlt: string;
  ingredients: string[];
  nutritionInfo: {
    label: string;
    value: string;
  }[];
  nutritionNote: string;
  texture: string;
  ageRecommendation: string;
  storageInfo: string;
  featured?: boolean;
}

export type BlogCategory =
  | 'Edukasi MPASI'
  | 'Resep MPASI'
  | 'Nutrisi Bayi'
  | 'Tekstur Makanan'
  | 'Jadwal Makan'
  | 'Keamanan Pangan'
  | 'Tips Parenting';

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  status: 'Published' | 'Draft';
  date: string;
  updatedDate?: string;
  category: BlogCategory;
  tags: string[];
  excerpt: string;
  coverImage: string;
  readingTime: string;
  author: string;
}

export interface NotionBlock {
  id: string;
  type: string;
  content: string;
  caption?: string;
  language?: string;
}

export interface FaqItem {
  id: string;
  topic: string;
  question: string;
  answer: string;
}

export interface BreadcrumbItem {
  label: string;
  href?: string;
}
