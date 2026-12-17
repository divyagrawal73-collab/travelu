import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';

const CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'temple', label: 'Temples' },
  { id: 'viewpoint', label: 'Viewpoints' },
  { id: 'village', label: 'Villages' },
  { id: 'restaurant', label: 'Food' },
  { id: 'adventure', label: 'Adventure' },
];

const MOCK_PLACES = [
  { id: '1', name: 'Boudhanath Stupa', category: 'temple', rating: 4.8, source: 'google' },
  { id: '2', name: 'Hidden Waterfall near Bandipur', category: 'viewpoint', rating: 0, source: 'reddit', redditScore: 342 },
  { id: '3', name: 'Pashupatinath Temple', category: 'temple', rating: 4.7, source: 'google' },
  { id: '4', name: 'Local Thakali Restaurant', category: 'restaurant', rating: 0, source: 'reddit', redditScore: 156 },
  { id: '5', name: 'Swayambhunath', category: 'temple', rating: 4.6, source: 'google' },
];

const MOCK_HOTELS = [
  { id: '1', name: 'Hotel Yak & Yeti', rating: 4.5, price: 12000, currency: 'NPR' },
  { id: '2', name: 'Dwarika\'s Hotel', rating: 4.7, price: 25000, currency: 'NPR' },
  { id: '3', name: 'Temple Tree Resort', rating: 4.4, price: 8000, currency: 'NPR' },
];

export default function ExploreScreen() {
  const [category, setCategory] = useState('all');

  const filteredPlaces = category === 'all'
    ? MOCK_PLACES
    : MOCK_PLACES.filter(p => p.category === category);

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>🔍 Explore Nepal</Text>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categories}>
        {CATEGORIES.map((cat) => (
          <TouchableOpacity
            key={cat.id}
            style={[styles.categoryChip, category === cat.id && styles.categoryChipActive]}
            onPress={() => setCategory(cat.id)}
          >
            <Text style={[styles.categoryText, category === cat.id && styles.categoryTextActive]}>
              {cat.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>📍 Places to Visit</Text>
        {filteredPlaces.map((place) => (
          <View key={place.id} style={styles.placeCard}>
            {place.source === 'reddit' && (
              <View style={styles.redditBadge}>
                <Text style={styles.redditText}>Reddit Discovery</Text>
              </View>
            )}
            <View style={styles.placeContent}>
              <Text style={styles.placeName}>{place.name}</Text>
              <View style={styles.placeMeta}>
                {place.rating > 0 && (
                  <Text style={styles.placeRating}>⭐ {place.rating}</Text>
                )}
                {place.redditScore && (
                  <Text style={styles.placeScore}>👍 {place.redditScore}</Text>
                )}
              </View>
            </View>
          </View>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🏨 Recommended Hotels</Text>
        {MOCK_HOTELS.map((hotel) => (
          <View key={hotel.id} style={styles.hotelCard}>
            <View style={styles.hotelContent}>
              <Text style={styles.hotelName}>{hotel.name}</Text>
              <View style={styles.hotelMeta}>
                <Text style={styles.hotelRating}>⭐ {hotel.rating}</Text>
                <Text style={styles.hotelPrice}>{hotel.currency} {hotel.price.toLocaleString()}/night</Text>
              </View>
            </View>
            <TouchableOpacity style={styles.bookButton}>
              <Text style={styles.bookButtonText}>Book</Text>
            </TouchableOpacity>
          </View>
        ))}
      </View>

      <View style={styles.quickLinks}>
        <TouchableOpacity style={styles.linkButton}>
          <Text style={styles.linkEmoji}>📅</Text>
          <Text style={styles.linkText}>Best Seasons</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.linkButton}>
          <Text style={styles.linkEmoji}>🗺️</Text>
          <Text style={styles.linkText}>Trail Maps</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.linkButton}>
          <Text style={styles.linkEmoji}>📋</Text>
          <Text style={styles.linkText}>Permits</Text>
        </TouchableOpacity>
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
    fontSize: 22,
    fontWeight: 'bold',
    color: '#111',
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  categories: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  categoryChip: {
    backgroundColor: '#F3F4F6',
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 8,
    marginRight: 8,
  },
  categoryChipActive: {
    backgroundColor: '#2563EB',
  },
  categoryText: {
    fontSize: 13,
    fontWeight: '500',
    color: '#374151',
  },
  categoryTextActive: {
    color: '#fff',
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
  placeCard: {
    backgroundColor: '#F9FAFB',
    borderRadius: 10,
    padding: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  redditBadge: {
    backgroundColor: '#FF4500',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    alignSelf: 'flex-start',
    marginBottom: 6,
  },
  redditText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '600',
  },
  placeContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  placeName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111',
    flex: 1,
  },
  placeMeta: {
    flexDirection: 'row',
    gap: 8,
  },
  placeRating: {
    fontSize: 12,
    color: '#F59E0B',
  },
  placeScore: {
    fontSize: 12,
    color: '#FF4500',
  },
  hotelCard: {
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
  hotelContent: {
    flex: 1,
  },
  hotelName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111',
    marginBottom: 4,
  },
  hotelMeta: {
    flexDirection: 'row',
    gap: 12,
  },
  hotelRating: {
    fontSize: 12,
    color: '#F59E0B',
  },
  hotelPrice: {
    fontSize: 12,
    color: '#059669',
    fontWeight: '500',
  },
  bookButton: {
    backgroundColor: '#2563EB',
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  bookButtonText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '600',
  },
  quickLinks: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 16,
    marginBottom: 32,
  },
  linkButton: {
    backgroundColor: '#F3F4F6',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 4,
  },
  linkEmoji: {
    fontSize: 24,
    marginBottom: 4,
  },
  linkText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#374151',
  },
});
