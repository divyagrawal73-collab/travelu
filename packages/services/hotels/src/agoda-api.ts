import { Hotel, HotelSearchResult, HotelSearchParams } from './types';

const BASE_URL = 'https://api.agoda.com/api';

export class AgodaClient {
  private apiKey: string;

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  async search(params: HotelSearchParams): Promise<HotelSearchResult> {
    const response = await fetch(`${BASE_URL}/search`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${this.apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        latitude: params.lat,
        longitude: params.lng,
        checkIn: params.checkIn,
        checkOut: params.checkOut,
        guests: params.guests,
      }),
    });

    const data = await response.json();
    return {
      hotels: data.hotels.map(this.mapHotel),
      totalResults: data.totalResults || 0,
    };
  }

  private mapHotel(result: any): Hotel {
    return {
      id: result.hotelId.toString(),
      name: result.hotelName,
      address: result.address || '',
      lat: result.latitude,
      lng: result.longitude,
      rating: result.rating || 0,
      reviewCount: result.reviewCount || 0,
      pricePerNight: result.price || 0,
      currency: result.currency || 'NPR',
      photoUrls: (result.photos || []).slice(0, 5),
      amenities: result.amenities || [],
      bookingUrl: result.bookingUrl,
    };
  }
}
