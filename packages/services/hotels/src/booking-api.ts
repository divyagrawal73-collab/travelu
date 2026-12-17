import { Hotel, HotelSearchResult, HotelSearchParams } from './types';

const BASE_URL = 'https://distributiontest-affiliate-api.booking.com/2.0';

export class BookingClient {
  private apiKey: string;

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  async search(params: HotelSearchParams): Promise<HotelSearchResult> {
    const response = await fetch(`${BASE_URL}/hotels`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${this.apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        location: { latitude: params.lat, longitude: params.lng },
        checkin: params.checkIn,
        checkout: params.checkOut,
        guests: params.guests,
        radius: params.radius || 10,
      }),
    });

    const data = await response.json();
    return {
      hotels: data.result.map(this.mapHotel),
      totalResults: data.total_results || 0,
    };
  }

  private mapHotel(result: any): Hotel {
    return {
      id: result.id,
      name: result.name,
      address: result.address,
      lat: result.location.latitude,
      lng: result.location.longitude,
      rating: result.review_score || 0,
      reviewCount: result.review_count || 0,
      pricePerNight: result.price || 0,
      currency: result.currency || 'NPR',
      photoUrls: (result.photos || []).slice(0, 5),
      amenities: result.facilities || [],
      bookingUrl: result.url,
    };
  }
}
