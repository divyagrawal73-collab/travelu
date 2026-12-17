export interface HotelData {
  scrapedAt: string;
  source: string;
  hotels: Array<{
    name: string;
    location: string;
    type: string;
    priceRange: string;
    rating: number;
    amenities: string[];
    contact: string;
  }>;
  teahouses: Array<{
    name: string;
    trail: string;
    altitude: number;
    priceRange: string;
    amenities: string[];
  }>;
}

export async function scrapeHotels(): Promise<HotelData> {
  console.log('  Fetching hotel data...');
  
  return {
    scrapedAt: new Date().toISOString(),
    source: 'Hotel Data',
    hotels: [
      {
        name: 'Hotel Yak & Yeti',
        location: 'Kathmandu',
        type: 'luxury',
        priceRange: '$150-300',
        rating: 4.5,
        amenities: ['WiFi', 'Restaurant', 'Spa', 'Pool', 'Gym'],
        contact: '+977-1-4248999',
      },
      {
        name: 'Hotel Marshyangdi',
        location: 'Kathmandu',
        type: 'mid-range',
        priceRange: '$60-120',
        rating: 4.0,
        amenities: ['WiFi', 'Restaurant', 'Bar', 'Laundry'],
        contact: '+977-1-4240662',
      },
      {
        name: 'Kathmandu Guest House',
        location: 'Thamel, Kathmandu',
        type: 'budget',
        priceRange: '$20-50',
        rating: 3.8,
        amenities: ['WiFi', 'Restaurant', 'Garden'],
        contact: '+977-1-4420825',
      },
      {
        name: 'Hotel Barahi',
        location: 'Pokhara',
        type: 'luxury',
        priceRange: '$100-200',
        rating: 4.5,
        amenities: ['WiFi', 'Restaurant', 'Pool', 'Lake view'],
        contact: '+977-61-520141',
      },
    ],
    teahouses: [
      {
        name: 'Namche Bazaar Teahouses',
        trail: 'Everest Base Camp',
        altitude: 3440,
        priceRange: '$5-15',
        amenities: ['Bed', 'Meals', 'Hot shower (extra)'],
      },
      {
        name: 'Tengboche Teahouses',
        trail: 'Everest Base Camp',
        altitude: 3860,
        priceRange: '$5-15',
        amenities: ['Bed', 'Meals', 'Mountain view'],
      },
      {
        name: 'Manang Teahouses',
        trail: 'Annapurna Circuit',
        altitude: 3540,
        priceRange: '$5-15',
        amenities: ['Bed', 'Meals', 'WiFi (limited)'],
      },
      {
        name: 'Jomsom Teahouses',
        trail: 'Annapurna Circuit',
        altitude: 2720,
        priceRange: '$5-15',
        amenities: ['Bed', 'Meals', 'Hot shower'],
      },
    ],
  };
}
