import { WeatherData, WeatherForecast } from './types';

const BASE_URL = 'https://api.openweathermap.org/data/2.5';

export class OpenWeatherClient {
  private apiKey: string;

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  async getCurrentWeather(lat: number, lng: number): Promise<WeatherData> {
    const params = new URLSearchParams({
      lat: lat.toString(),
      lon: lng.toString(),
      appid: this.apiKey,
      units: 'metric',
    });

    const response = await fetch(`${BASE_URL}/weather?${params}`);
    const data = await response.json();

    return {
      temperature: data.main.temp,
      feelsLike: data.main.feels_like,
      humidity: data.main.humidity,
      windSpeed: data.wind.speed,
      description: data.weather[0].description,
      icon: data.weather[0].icon,
      city: data.name,
      country: data.sys.country,
      timestamp: data.dt * 1000,
    };
  }

  async getForecast(lat: number, lng: number): Promise<WeatherForecast[]> {
    const params = new URLSearchParams({
      lat: lat.toString(),
      lon: lng.toString(),
      appid: this.apiKey,
      units: 'metric',
      cnt: '5',
    });

    const response = await fetch(`${BASE_URL}/forecast?${params}`);
    const data = await response.json();

    return data.list.map((item: any) => ({
      date: new Date(item.dt * 1000).toISOString().split('T')[0],
      tempMin: item.main.temp_min,
      tempMax: item.main.temp_max,
      description: item.weather[0].description,
      icon: item.weather[0].icon,
      precipitation: item.pop * 100,
    }));
  }
}
