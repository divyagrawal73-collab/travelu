export interface NewsArticle {
  id: string;
  title: string;
  description: string;
  content?: string;
  url: string;
  imageUrl?: string;
  source: string;
  publishedAt: string;
  category: 'travel' | 'trekking' | 'culture' | 'safety' | 'weather' | 'general';
}

export interface NewsFeed {
  articles: NewsArticle[];
  lastUpdated: string;
}

export type NewsCategory = NewsArticle['category'];
