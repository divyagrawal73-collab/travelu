import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, Linking } from 'react-native';

interface Hotel {
  id: string;
  name: string;
  address: string;
  rating: number;
  reviewCount: number;
  pricePerNight: number;
  currency: string;
  photoUrls: string[];
  bookingUrl?: string;
}

interface HotelCardProps {
  hotel: Hotel;
  onPress?: () => void;
}

export function HotelCard({ hotel, onPress }: HotelCardProps) {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      {hotel.photoUrls[0] ? (
        <Image source={{ uri: hotel.photoUrls[0] }} style={styles.image} />
      ) : (
        <View style={styles.placeholderImage}>
          <Text style={styles.placeholderText}>🏨</Text>
        </View>
      )}
      <View style={styles.content}>
        <Text style={styles.name}>{hotel.name}</Text>
        <Text style={styles.address} numberOfLines={1}>{hotel.address}</Text>
        <View style={styles.meta}>
          <Text style={styles.rating}>⭐ {hotel.rating.toFixed(1)}</Text>
          <Text style={styles.reviews}>({hotel.reviewCount} reviews)</Text>
        </View>
        <View style={styles.priceRow}>
          <Text style={styles.price}>{hotel.currency} {hotel.pricePerNight.toLocaleString()}</Text>
          <Text style={styles.perNight}>/night</Text>
        </View>
        {hotel.bookingUrl && (
          <TouchableOpacity
            style={styles.bookButton}
            onPress={() => Linking.openURL(hotel.bookingUrl!)}
          >
            <Text style={styles.bookButtonText}>Book Now</Text>
          </TouchableOpacity>
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#F9FAFB',
    borderRadius: 10,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  image: {
    width: '100%',
    height: 120,
  },
  placeholderImage: {
    width: '100%',
    height: 80,
    backgroundColor: '#E5E7EB',
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    fontSize: 32,
  },
  content: {
    padding: 10,
  },
  name: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111',
    marginBottom: 2,
  },
  address: {
    fontSize: 12,
    color: '#6B7280',
  },
  meta: {
    flexDirection: 'row',
    gap: 4,
    marginTop: 4,
  },
  rating: {
    fontSize: 12,
    color: '#F59E0B',
  },
  reviews: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginTop: 6,
  },
  price: {
    fontSize: 16,
    fontWeight: '600',
    color: '#059669',
  },
  perNight: {
    fontSize: 12,
    color: '#6B7280',
    marginLeft: 2,
  },
  bookButton: {
    backgroundColor: '#2563EB',
    borderRadius: 6,
    padding: 8,
    alignItems: 'center',
    marginTop: 8,
  },
  bookButtonText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '600',
  },
});
