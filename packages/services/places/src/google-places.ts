import { Place, PlaceSearchResult, PlaceDetails } from './types';

const BASE_URL = 'https://maps.googleapis.com/maps/api/place';

export class GooglePlacesClient {
  private apiKey: string;

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  async searchNearby(
    lat: number,
    lng: number,
    radius: number = 5000,
    type?: string
  ): Promise<PlaceSearchResult> {
    const params = new URLSearchParams({
      location: `${lat},${lng}`,
      radius: radius.toString(),
      key: this.apiKey,
    });
    if (type) params.append('type', type);

    const response = await fetch(`${BASE_URL}/nearbysearch/json?${params}`);
    const data = await response.json();

    return {
      places: data.results.map(this.mapPlace),
      nextPageToken: data.next_page_token,
    };
  }

  async searchByText(query: string): Promise<PlaceSearchResult> {
    const params = new URLSearchParams({
      query,
      key: this.apiKey,
    });

    const response = await fetch(`${BASE_URL}/textsearch/json?${params}`);
    const data = await response.json();

    return {
      places: data.results.map(this.mapPlace),
      nextPageToken: data.next_page_token,
    };
  }

  async getDetails(placeId: string): Promise<PlaceDetails> {
    const params = new URLSearchParams({
      place_id: placeId,
      fields: 'name,formatted_address,geometry,rating,user_ratings_total,photos,types,opening_hours,price_level,website,phone_number,reviews,editorial_summary',
      key: this.apiKey,
    });

    const response = await fetch(`${BASE_URL}/details/json?${params}`);
    const data = await response.json();
    const result = data.result;

    return {
      id: result.place_id,
      name: result.name,
      address: result.formatted_address,
      lat: result.geometry.location.lat,
      lng: result.geometry.location.lng,
      rating: result.rating || 0,
      userRatingsTotal: result.user_ratings_total || 0,
      photoUrls: (result.photos || []).map((p: any) =>
        `${BASE_URL}/photo?maxwidth=400&photoreference=${p.photo_reference}&key=${this.apiKey}`
      ),
      types: result.types || [],
      openingHours: result.opening_hours,
      priceLevel: result.price_level,
      website: result.website,
      phoneNumber: result.phone_number,
      reviews: (result.reviews || []).map((r: any) => ({
        author: r.author_name,
        rating: r.rating,
        text: r.text,
        time: r.time,
      })),
      editorialSummary: result.editorial_summary?.overview,
    };
  }

  private mapPlace(result: any): Place {
    return {
      id: result.place_id,
      name: result.name,
      address: result.formatted_address,
      lat: result.geometry.location.lat,
      lng: result.geometry.location.lng,
      rating: result.rating || 0,
      userRatingsTotal: result.user_ratings_total || 0,
      photoUrls: (result.photos || []).slice(0, 3).map((p: any) =>
        `${BASE_URL}/photo?maxwidth=400&photoreference=${p.photo_reference}&key=${this.apiKey}`
      ),
      types: result.types || [],
      openingHours: result.opening_hours,
      priceLevel: result.price_level,
    };
  }
}
