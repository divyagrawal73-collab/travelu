import { NewsArticle, NewsCategory } from './types';

const BASE_URL = 'https://newsapi.org/v2';

export class NewsAPIClient {
  private apiKey: string;

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  async searchNepalTravel(): Promise<NewsArticle[]> {
    const params = new URLSearchParams({
      q: 'Nepal travel OR trekking OR Himalaya',
      language: 'en',
      sortBy: 'publishedAt',
      pageSize: '20',
      apiKey: this.apiKey,
    });

    const response = await fetch(`${BASE_URL}/everything?${params}`);
    const data = await response.json();

    return (data.articles || []).map((article: any) => ({
      id: article.url,
      title: article.title,
      description: article.description || '',
      content: article.content,
      url: article.url,
      imageUrl: article.urlToImage,
      source: article.source.name,
      publishedAt: article.publishedAt,
      category: this.categorizeArticle(article.title, article.description),
    }));
  }

  private categorizeArticle(title: string, description: string): NewsCategory {
    const text = `${title} ${description}`.toLowerCase();
    if (text.includes('trek') || text.includes('himalaya') || text.includes('everest')) return 'trekking';
    if (text.includes('temple') || text.includes('culture') || text.includes('festival')) return 'culture';
    if (text.includes('safety') || text.includes('rescue') || text.includes('accident')) return 'safety';
    if (text.includes('weather') || text.includes('monsoon') || text.includes('rain')) return 'weather';
    if (text.includes('travel') || text.includes('tourist') || text.includes('visit')) return 'travel';
    return 'general';
  }
}
