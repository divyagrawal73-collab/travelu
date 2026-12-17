export interface Place {
  id: string;
  name: string;
  address: string;
  lat: number;
  lng: number;
  rating: number;
  userRatingsTotal: number;
  photoUrls: string[];
  types: string[];
  openingHours?: {
    openNow: boolean;
    weekdayDescriptions: string[];
  };
  priceLevel?: number;
  website?: string;
  phoneNumber?: string;
}

export interface PlaceSearchResult {
  places: Place[];
  nextPageToken?: string;
}

export interface PlaceDetails extends Place {
  reviews: PlaceReview[];
  editorialSummary?: string;
}

export interface PlaceReview {
  author: string;
  rating: number;
  text: string;
  time: string;
}

export type PlaceCategory =
  | 'temple'
  | 'viewpoint'
  | 'village'
  | 'restaurant'
  | 'adventure'
  | 'cultural'
  | 'nature'
  | 'other';
