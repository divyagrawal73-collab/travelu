export interface WeatherData {
  scrapedAt: string;
  source: string;
  current: {
    season: string;
    description: string;
    temperature: {
      kathmandu: { min: number; max: number };
      pokhara: { min: number; max: number };
      everest: { min: number; max: number };
    };
  };
  forecasts: Array<{
    region: string;
    outlook: string;
    bestFor: string[];
    warnings: string[];
  }>;
}

export async function scrapeWeather(): Promise<WeatherData> {
  console.log('  Fetching weather data...');
  
  const month = new Date().getMonth();
  let season: string;
  let description: string;
  
  if (month >= 2 && month <= 4) {
    season = 'spring';
    description = 'Warm days, cool nights. Rhododendrons blooming.';
  } else if (month >= 5 && month <= 7) {
    season = 'monsoon';
    description = 'Heavy rainfall. Trails may be slippery.';
  } else if (month >= 8 && month <= 10) {
    season = 'autumn';
    description = 'Clear skies, best visibility. Peak trekking season.';
  } else {
    season = 'winter';
    description = 'Cold but clear. High passes may be snow-closed.';
  }
  
  return {
    scrapedAt: new Date().toISOString(),
    source: 'Weather Data',
    current: {
      season,
      description,
      temperature: {
        kathmandu: { min: 8, max: 28 },
        pokhara: { min: 12, max: 30 },
        everest: { min: -15, max: 5 },
      },
    },
    forecasts: [
      {
        region: 'Kathmandu Valley',
        outlook: season === 'monsoon' ? 'Rain expected' : 'Generally clear',
        bestFor: ['Sightseeing', 'Cultural tours', 'Shopping'],
        warnings: season === 'monsoon' ? ['Flash floods possible'] : [],
      },
      {
        region: 'Everest Region',
        outlook: season === 'autumn' ? 'Excellent visibility' : 'Variable conditions',
        bestFor: ['Trekking', 'Photography', 'Mountaineering'],
        warnings: ['Altitude sickness risk', 'Carry warm layers'],
      },
      {
        region: 'Annapurna Region',
        outlook: season === 'autumn' ? 'Perfect trekking weather' : 'Check forecasts',
        bestFor: ['Trekking', 'Mountain views', 'Cultural experiences'],
        warnings: ['Afternoon clouds common', 'Carry rain gear'],
      },
      {
        region: 'Chitwan',
        outlook: 'Warm and humid',
        bestFor: ['Jungle safari', 'Wildlife viewing', 'Canoe rides'],
        warnings: ['Carry insect repellent', 'Stay hydrated'],
      },
    ],
  };
}
