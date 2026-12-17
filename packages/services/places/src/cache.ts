import { Place, PlaceDetails } from './types';

const CACHE_KEY_PREFIX = 'places_cache_';
const CACHE_DURATION = 24 * 60 * 60 * 1000; // 24 hours

interface CacheEntry<T> {
  data: T;
  timestamp: number;
}

export class PlacesCache {
  private getKey(key: string): string {
    return `${CACHE_KEY_PREFIX}${key}`;
  }

  private isValid<T>(entry: CacheEntry<T> | null): boolean {
    if (!entry) return false;
    return Date.now() - entry.timestamp < CACHE_DURATION;
  }

  async getSearchResults(query: string): Promise<Place[] | null> {
    try {
      const raw = localStorage.getItem(this.getKey(`search_${query}`));
      const entry: CacheEntry<Place[]> | null = raw ? JSON.parse(raw) : null;
      if (this.isValid(entry)) return entry!.data;
      return null;
    } catch {
      return null;
    }
  }

  async setSearchResults(query: string, places: Place[]): Promise<void> {
    const entry: CacheEntry<Place[]> = { data: places, timestamp: Date.now() };
    localStorage.setItem(this.getKey(`search_${query}`), JSON.stringify(entry));
  }

  async getDetails(placeId: string): Promise<PlaceDetails | null> {
    try {
      const raw = localStorage.getItem(this.getKey(`details_${placeId}`));
      const entry: CacheEntry<PlaceDetails> | null = raw ? JSON.parse(raw) : null;
      if (this.isValid(entry)) return entry!.data;
      return null;
    } catch {
      return null;
    }
  }

  async setDetails(placeId: string, details: PlaceDetails): Promise<void> {
    const entry: CacheEntry<PlaceDetails> = { data: details, timestamp: Date.now() };
    localStorage.setItem(this.getKey(`details_${placeId}`), JSON.stringify(entry));
  }
}
