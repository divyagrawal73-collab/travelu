import { RedditPlace } from './types';

const CACHE_KEY_PREFIX = 'reddit_cache_';
const CACHE_DURATION = 24 * 60 * 60 * 1000; // 24 hours

interface CacheEntry<T> {
  data: T;
  timestamp: number;
}

export class RedditCache {
  private getKey(key: string): string {
    return `${CACHE_KEY_PREFIX}${key}`;
  }

  private isValid<T>(entry: CacheEntry<T> | null): boolean {
    if (!entry) return false;
    return Date.now() - entry.timestamp < CACHE_DURATION;
  }

  async getSearchResults(query: string): Promise<RedditPlace[] | null> {
    try {
      const raw = localStorage.getItem(this.getKey(`search_${query}`));
      const entry: CacheEntry<RedditPlace[]> | null = raw ? JSON.parse(raw) : null;
      if (this.isValid(entry)) return entry!.data;
      return null;
    } catch {
      return null;
    }
  }

  async setSearchResults(query: string, places: RedditPlace[]): Promise<void> {
    const entry: CacheEntry<RedditPlace[]> = { data: places, timestamp: Date.now() };
    localStorage.setItem(this.getKey(`search_${query}`), JSON.stringify(entry));
  }
}
