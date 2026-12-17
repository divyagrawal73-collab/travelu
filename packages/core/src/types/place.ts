export interface Place {
  id: string;
  name: string;
  type: PlaceType;
  latitude: number;
  longitude: number;
  altitude: number;
  description: string;
  rating: number;
  priceRange: PriceRange;
  amenities: string[];
  photos: string[];
}

export type PlaceType = 'teahouse' | 'restaurant' | 'temple' | 'viewpoint' | 'campsite' | 'village' | 'other';
export type PriceRange = 'budget' | 'mid' | 'luxury';

export interface Trail {
  id: string;
  name: string;
  region: string;
  difficulty: Difficulty;
  durationDays: number;
  maxAltitude: number;
  distanceKm: number;
  permits: string[];
  bestSeason: string;
  routeGeojson: GeoJSON.LineString;
  description: string;
  highlights: string[];
}

export type Difficulty = 'easy' | 'moderate' | 'hard' | 'extreme';

export interface GeoJSON {
  type: 'LineString' | 'Point' | 'Polygon';
  coordinates: number[][] | number[];
}
