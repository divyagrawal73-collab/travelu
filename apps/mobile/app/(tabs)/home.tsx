import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, RefreshControl } from 'react-native';

interface WeatherData {
  temperature: number;
  feelsLike: number;
  humidity: number;
  windSpeed: number;
  description: string;
  city: string;
}

interface NewsArticle {
  id: string;
  title: string;
  description: string;
  url: string;
  source: string;
  publishedAt: string;
  category: string;
}

interface Place {
  id: string;
  name: string;
  address?: string;
  rating?: number;
  photoUrls?: string[];
}

// Mock data for now - will be replaced with real API calls
const MOCK_WEATHER: WeatherData = {
  temperature: 22,
  feelsLike: 24,
  humidity: 65,
  windSpeed: 3.2,
  description: 'Partly cloudy',
  city: 'Kathmandu',
};

const MOCK_NEWS: NewsArticle[] = [
  {
    id: '1',
    title: 'Best Time to Trek Everest Base Camp in 2026',
    description: 'Expert advice on planning your EBC trek for the best weather conditions.',
    url: 'https://example.com',
    source: 'Nepal Travel Guide',
    publishedAt: new Date().toISOString(),
    category: 'trekking',
  },
  {
    id: '2',
    title: 'New Tourist Visa Rules for Nepal',
    description: 'Nepal simplifies visa process for international tourists.',
    url: 'https://example.com',
    source: 'NTB',
    publishedAt: new Date().toISOString(),
    category: 'travel',
  },
];

const MOCK_PLACES: Place[] = [
  { id: '1', name: 'Boudhanath Stupa', rating: 4.8 },
  { id: '2', name: 'Pashupatinath Temple', rating: 4.7 },
  { id: '3', name: 'Swayambhunath', rating: 4.6 },
];

export default function HomeScreen() {
  const [weather, setWeather] = useState<WeatherData>(MOCK_WEATHER);
  const [news, setNews] = useState<NewsArticle[]>(MOCK_NEWS);
  const [places, setPlaces] = useState<Place[]>(MOCK_PLACES);
  const [refreshing, setRefreshing] = useState(false);

  const loadData = async () => {
    // TODO: Replace with real API calls
    // const weatherClient = new OpenWeatherClient(API_KEY);
    // const newsAggregator = new NewsAggregator(API_KEY);
    // const placesClient = new GooglePlacesClient(API_KEY);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  };

  return (
    <ScrollView
      style={styles.container}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
    >
      <Text style={styles.title}>🏔️ Travelu</Text>
      <Text style={styles.subtitle}>Your Nepal Travel Companion</Text>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Current Weather</Text>
        <View style={styles.weatherCard}>
          <View style={styles.weatherHeader}>
            <Text style={styles.weatherCity}>{weather.city}</Text>
            <Text style={styles.weatherTemp}>{weather.temperature}°C</Text>
          </View>
          <View style={styles.weatherDetails}>
            <View style={styles.weatherDetail}>
              <Text style={styles.weatherDetailLabel}>Feels like</Text>
              <Text style={styles.weatherDetailValue}>{weather.feelsLike}°C</Text>
            </View>
            <View style={styles.weatherDetail}>
              <Text style={styles.weatherDetailLabel}>Humidity</Text>
              <Text style={styles.weatherDetailValue}>{weather.humidity}%</Text>
            </View>
            <View style={styles.weatherDetail}>
              <Text style={styles.weatherDetailLabel}>Wind</Text>
              <Text style={styles.weatherDetailValue}>{weather.windSpeed} m/s</Text>
            </View>
          </View>
          <Text style={styles.weatherDescription}>{weather.description}</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Trending Places</Text>
        {places.map((place) => (
          <View key={place.id} style={styles.placeCard}>
            <Text style={styles.placeName}>{place.name}</Text>
            {place.rating && (
              <Text style={styles.placeRating}>⭐ {place.rating}</Text>
            )}
          </View>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Latest News</Text>
        {news.map((article) => (
          <View key={article.id} style={styles.newsCard}>
            <View style={styles.newsHeader}>
              <View style={styles.newsCategoryBadge}>
                <Text style={styles.newsCategoryText}>{article.category.toUpperCase()}</Text>
              </View>
              <Text style={styles.newsSource}>{article.source}</Text>
            </View>
            <Text style={styles.newsTitle}>{article.title}</Text>
            <Text style={styles.newsDescription} numberOfLines={2}>{article.description}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#111',
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  subtitle: {
    fontSize: 14,
    color: '#6B7280',
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  section: {
    marginBottom: 20,
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111',
    marginBottom: 10,
  },
  weatherCard: {
    backgroundColor: '#EFF6FF',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#BFDBFE',
  },
  weatherHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  weatherCity: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111',
  },
  weatherTemp: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2563EB',
  },
  weatherDetails: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 8,
  },
  weatherDetail: {
    alignItems: 'center',
  },
  weatherDetailLabel: {
    fontSize: 11,
    color: '#6B7280',
  },
  weatherDetailValue: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
  },
  weatherDescription: {
    fontSize: 13,
    color: '#374151',
    textAlign: 'center',
    textTransform: 'capitalize',
  },
  placeCard: {
    backgroundColor: '#F9FAFB',
    borderRadius: 10,
    padding: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  placeName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111',
  },
  placeRating: {
    fontSize: 12,
    color: '#F59E0B',
  },
  newsCard: {
    backgroundColor: '#F9FAFB',
    borderRadius: 10,
    padding: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  newsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  newsCategoryBadge: {
    backgroundColor: '#EFF6FF',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  newsCategoryText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#2563EB',
  },
  newsSource: {
    fontSize: 11,
    color: '#9CA3AF',
  },
  newsTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111',
    marginBottom: 4,
  },
  newsDescription: {
    fontSize: 13,
    color: '#374151',
    lineHeight: 18,
  },
});
