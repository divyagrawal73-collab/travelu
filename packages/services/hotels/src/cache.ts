import { Hotel, HotelDetails } from './types';

const CACHE_KEY_PREFIX = 'hotels_cache_';
const CACHE_DURATION = 24 * 60 * 60 * 1000; // 24 hours

interface CacheEntry<T> {
  data: T;
  timestamp: number;
}

export class HotelsCache {
  private getKey(key: string): string {
    return `${CACHE_KEY_PREFIX}${key}`;
  }

  private isValid<T>(entry: CacheEntry<T> | null): boolean {
    if (!entry) return false;
    return Date.now() - entry.timestamp < CACHE_DURATION;
  }

  async getSearchResults(query: string): Promise<Hotel[] | null> {
    try {
      const raw = localStorage.getItem(this.getKey(`search_${query}`));
      const entry: CacheEntry<Hotel[]> | null = raw ? JSON.parse(raw) : null;
      if (this.isValid(entry)) return entry!.data;
      return null;
    } catch {
      return null;
    }
  }

  async setSearchResults(query: string, hotels: Hotel[]): Promise<void> {
    const entry: CacheEntry<Hotel[]> = { data: hotels, timestamp: Date.now() };
    localStorage.setItem(this.getKey(`search_${query}`), JSON.stringify(entry));
  }

  async getDetails(hotelId: string): Promise<HotelDetails | null> {
    try {
      const raw = localStorage.getItem(this.getKey(`details_${hotelId}`));
      const entry: CacheEntry<HotelDetails> | null = raw ? JSON.parse(raw) : null;
      if (this.isValid(entry)) return entry!.data;
      return null;
    } catch {
      return null;
    }
  }

  async setDetails(hotelId: string, details: HotelDetails): Promise<void> {
    const entry: CacheEntry<HotelDetails> = { data: details, timestamp: Date.now() };
    localStorage.setItem(this.getKey(`details_${hotelId}`), JSON.stringify(entry));
  }
}
