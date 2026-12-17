import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface WeatherData {
  temperature: number;
  feelsLike: number;
  humidity: number;
  windSpeed: number;
  description: string;
  city: string;
}

interface WeatherCardProps {
  weather: WeatherData;
}

export function WeatherCard({ weather }: WeatherCardProps) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.city}>{weather.city}</Text>
        <Text style={styles.temp}>{Math.round(weather.temperature)}°C</Text>
      </View>
      <View style={styles.details}>
        <View style={styles.detailItem}>
          <Text style={styles.detailLabel}>Feels like</Text>
          <Text style={styles.detailValue}>{Math.round(weather.feelsLike)}°C</Text>
        </View>
        <View style={styles.detailItem}>
          <Text style={styles.detailLabel}>Humidity</Text>
          <Text style={styles.detailValue}>{weather.humidity}%</Text>
        </View>
        <View style={styles.detailItem}>
          <Text style={styles.detailLabel}>Wind</Text>
          <Text style={styles.detailValue}>{weather.windSpeed} m/s</Text>
        </View>
      </View>
      <Text style={styles.description}>{weather.description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#EFF6FF',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#BFDBFE',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  city: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111',
  },
  temp: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2563EB',
  },
  details: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 8,
  },
  detailItem: {
    alignItems: 'center',
  },
  detailLabel: {
    fontSize: 11,
    color: '#6B7280',
  },
  detailValue: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
  },
  description: {
    fontSize: 13,
    color: '#374151',
    textAlign: 'center',
    textTransform: 'capitalize',
  },
});
