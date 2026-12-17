import { NewsArticle } from './types';

const NEPAL_RSS_FEEDS = [
  'https://www.ntb.gov.np/rss',
  'https://kathmandupost.com/feed',
  'https://www.thenepalitea.com/feed/',
  'https://www.adventurefinders.com/feed/',
];

export class RSSFeedParser {
  async fetchFeed(url: string): Promise<NewsArticle[]> {
    try {
      const response = await fetch(url);
      const text = await response.text();
      return this.parseRSS(text, url);
    } catch (error) {
      console.error(`Failed to fetch RSS feed: ${url}`, error);
      return [];
    }
  }

  private parseRSS(xml: string, sourceUrl: string): NewsArticle[] {
    const items: NewsArticle[] = [];
    const itemRegex = /<item>([\s\S]*?)<\/item>/g;
    let match;

    while ((match = itemRegex.exec(xml)) !== null) {
      const itemXml = match[1];
      const title = this.extractTag(itemXml, 'title');
      const link = this.extractTag(itemXml, 'link');
      const description = this.extractTag(itemXml, 'description');
      const pubDate = this.extractTag(itemXml, 'pubDate');

      if (title && link) {
        items.push({
          id: link,
          title,
          description: description || '',
          url: link,
          source: new URL(sourceUrl).hostname,
          publishedAt: pubDate ? new Date(pubDate).toISOString() : new Date().toISOString(),
          category: 'general',
        });
      }
    }

    return items;
  }

  private extractTag(xml: string, tag: string): string | null {
    const regex = new RegExp(`<${tag}[^>]*>(?:<!\\[CDATA\\[)?(.*?)(?:\\]\\]>)?</${tag}>`, 's');
    const match = xml.match(regex);
    return match ? match[1].trim() : null;
  }

  async fetchAllFeeds(): Promise<NewsArticle[]> {
    const feedPromises = NEPAL_RSS_FEEDS.map(url => this.fetchFeed(url));
    const feeds = await Promise.all(feedPromises);
    return feeds.flat();
  }
}
