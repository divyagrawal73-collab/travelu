export interface WeatherData {
  temperature: number;
  feelsLike: number;
  humidity: number;
  windSpeed: number;
  description: string;
  icon: string;
  city: string;
  country: string;
  timestamp: number;
}

export interface WeatherForecast {
  date: string;
  tempMin: number;
  tempMax: number;
  description: string;
  icon: string;
  precipitation: number;
}

export interface SeasonInfo {
  season: 'spring' | 'summer' | 'autumn' | 'winter';
  months: string;
  temperature: string;
  rainfall: string;
  bestFor: string[];
  description: string;
}

export interface TrailSeason {
  trailId: string;
  season: string;
  rating: number;
  description: string;
  warnings?: string[];
}
