import { NewsArticle, NewsFeed, NewsCategory } from './types';
import { NewsAPIClient } from './newsapi';
import { RSSFeedParser } from './rss-feeds';

export class NewsAggregator {
  private newsApi: NewsAPIClient;
  private rssParser: RSSFeedParser;
  private cache: Map<string, NewsFeed> = new Map();

  constructor(newsApiKey: string) {
    this.newsApi = new NewsAPIClient(newsApiKey);
    this.rssParser = new RSSFeedParser();
  }

  async getNews(category?: NewsCategory): Promise<NewsFeed> {
    const cacheKey = category || 'all';
    const cached = this.cache.get(cacheKey);
    if (cached && Date.now() - new Date(cached.lastUpdated).getTime() < 3600000) {
      return cached;
    }

    const [newsApiArticles, rssArticles] = await Promise.all([
      this.newsApi.searchNepalTravel(),
      this.rssParser.fetchAllFeeds(),
    ]);

    const allArticles = [...newsApiArticles, ...rssArticles];
    const deduplicated = this.deduplicateArticles(allArticles);
    const filtered = category ? deduplicated.filter(a => a.category === category) : deduplicated;
    const sorted = filtered.sort((a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    );

    const feed: NewsFeed = {
      articles: sorted.slice(0, 20),
      lastUpdated: new Date().toISOString(),
    };

    this.cache.set(cacheKey, feed);
    return feed;
  }

  private deduplicateArticles(articles: NewsArticle[]): NewsArticle[] {
    const seen = new Set<string>();
    return articles.filter(article => {
      const key = article.title.toLowerCase().slice(0, 50);
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }
}
