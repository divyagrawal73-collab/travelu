export interface Hotel {
  id: string;
  name: string;
  address: string;
  lat: number;
  lng: number;
  rating: number;
  reviewCount: number;
  pricePerNight: number;
  currency: string;
  photoUrls: string[];
  amenities: string[];
  description?: string;
  checkIn?: string;
  checkOut?: string;
  bookingUrl?: string;
}

export interface HotelSearchResult {
  hotels: Hotel[];
  totalResults: number;
}

export interface HotelDetails extends Hotel {
  reviews: HotelReview[];
  nearbyAttractions: string[];
}

export interface HotelReview {
  author: string;
  rating: number;
  text: string;
  date: string;
}

export interface HotelSearchParams {
  lat: number;
  lng: number;
  checkIn: string;
  checkOut: string;
  guests: number;
  radius?: number;
}
