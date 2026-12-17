import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';

interface Place {
  id: string;
  name: string;
  address?: string;
  location?: string;
  rating?: number;
  photoUrls?: string[];
  source?: string;
  redditScore?: number;
  redditComments?: number;
}

interface PlaceCardProps {
  place: Place;
  onPress?: () => void;
}

export function PlaceCard({ place, onPress }: PlaceCardProps) {
  const isReddit = place.source === 'reddit';

  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      {isReddit && (
        <View style={styles.redditBadge}>
          <Text style={styles.redditText}>Reddit Discovery</Text>
        </View>
      )}
      {place.photoUrls && place.photoUrls[0] ? (
        <Image source={{ uri: place.photoUrls[0] }} style={styles.image} />
      ) : (
        <View style={styles.placeholderImage}>
          <Text style={styles.placeholderText}>📍</Text>
        </View>
      )}
      <View style={styles.content}>
        <Text style={styles.name}>{place.name}</Text>
        {place.address && <Text style={styles.address} numberOfLines={1}>{place.address}</Text>}
        {place.location && (
          <Text style={styles.address} numberOfLines={1}>{place.location}</Text>
        )}
        <View style={styles.meta}>
          {place.rating !== undefined && (
            <Text style={styles.rating}>⭐ {place.rating.toFixed(1)}</Text>
          )}
          {place.redditScore !== undefined && (
            <Text style={styles.score}>👍 {place.redditScore}</Text>
          )}
          {place.redditComments !== undefined && (
            <Text style={styles.comments}>💬 {place.redditComments}</Text>
          )}
        </View>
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
  redditBadge: {
    backgroundColor: '#FF4500',
    paddingHorizontal: 8,
    paddingVertical: 4,
    alignSelf: 'flex-start',
  },
  redditText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '600',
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
    gap: 8,
    marginTop: 6,
  },
  rating: {
    fontSize: 12,
    color: '#F59E0B',
  },
  score: {
    fontSize: 12,
    color: '#FF4500',
  },
  comments: {
    fontSize: 12,
    color: '#6B7280',
  },
});
