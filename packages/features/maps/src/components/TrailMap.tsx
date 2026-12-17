import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

interface TrailMapProps {
  trailId?: string;
  initialRegion?: {
    latitude: number;
    longitude: number;
    latitudeDelta: number;
    longitudeDelta: number;
  };
  showUserLocation?: boolean;
  style?: object;
}

// Simulated trail coordinates for demonstration
const TRAIL_COORDINATES: Record<string, Array<{lat: number; lng: number; name: string; altitude: number}>> = {
  'ebc': [
    { lat: 27.9881, lng: 86.9250, name: 'Lukla', altitude: 2860 },
    { lat: 27.8069, lng: 86.7140, name: 'Namche Bazaar', altitude: 3440 },
    { lat: 27.8367, lng: 86.7631, name: 'Tengboche', altitude: 3860 },
    { lat: 27.8467, lng: 86.8367, name: 'Dingboche', altitude: 4410 },
    { lat: 27.8833, lng: 86.8500, name: 'Lobuche', altitude: 4940 },
    { lat: 27.9000, lng: 86.8525, name: 'Gorak Shep', altitude: 5164 },
    { lat: 28.0025, lng: 86.8528, name: 'Everest Base Camp', altitude: 5364 },
  ],
  'abc': [
    { lat: 28.2096, lng: 83.9856, name: 'Nayapul', altitude: 1070 },
    { lat: 28.3333, lng: 83.8167, name: 'Ghorepani', altitude: 2860 },
    { lat: 28.3833, lng: 83.8500, name: 'Tadapani', altitude: 2630 },
    { lat: 28.4167, lng: 83.8667, name: 'Chhomrong', altitude: 2170 },
    { lat: 28.4667, lng: 83.8833, name: 'Dovan', altitude: 2580 },
    { lat: 28.5167, lng: 83.9000, name: 'Machapuchare BC', altitude: 3700 },
    { lat: 28.5300, lng: 83.8781, name: 'Annapurna Base Camp', altitude: 4130 },
  ],
  'langtang': [
    { lat: 27.9667, lng: 85.4167, name: 'Syabrubesi', altitude: 1550 },
    { lat: 28.0167, lng: 85.4333, name: 'Lama Hotel', altitude: 2380 },
    { lat: 28.0667, lng: 85.4500, name: 'Langtang Village', altitude: 3430 },
    { lat: 28.1167, lng: 85.4667, name: 'Kyanjin Gompa', altitude: 3870 },
    { lat: 28.1500, lng: 85.4833, name: 'Tserko Ri', altitude: 4984 },
  ],
};

export function TrailMap({ trailId, initialRegion, showUserLocation = false, style }: TrailMapProps) {
  const [selectedPoint, setSelectedPoint] = useState<any>(null);
  const coordinates = TRAIL_COORDINATES[trailId || 'ebc'] || TRAIL_COORDINATES['ebc'];

  const region = initialRegion || {
    latitude: coordinates[0]?.lat || 27.9881,
    longitude: coordinates[0]?.lng || 86.925,
    latitudeDelta: 0.5,
    longitudeDelta: 0.5,
  };

  return (
    <View style={[styles.container, style]}>
      {/* Map placeholder - replace with MapLibre GL in production */}
      <View style={styles.mapPlaceholder}>
        <Text style={styles.mapIcon}>🗺️</Text>
        <Text style={styles.mapTitle}>Offline Map</Text>
        <Text style={styles.mapSubtitle}>
          {trailId ? `Trail: ${trailId.toUpperCase()}` : 'Nepal Trekking Map'}
        </Text>
      </View>

      {/* Trail info overlay */}
      <View style={styles.trailInfo}>
        <Text style={styles.trailTitle}>📍 Trail Waypoints</Text>
        {coordinates.map((point, index) => (
          <View key={index} style={styles.waypoint}>
            <View style={styles.waypointDot} />
            <View style={styles.waypointInfo}>
              <Text style={styles.waypointName}>{point.name}</Text>
              <Text style={styles.waypointAlt}>{point.altitude.toLocaleString()}m</Text>
            </View>
            {index < coordinates.length - 1 && <Text style={styles.waypointArrow}>↓</Text>}
          </View>
        ))}
      </View>

      {/* Elevation profile */}
      <View style={styles.elevationProfile}>
        <Text style={styles.elevationTitle}>📊 Elevation Profile</Text>
        <View style={styles.elevationChart}>
          {coordinates.map((point, index) => {
            const maxAlt = Math.max(...coordinates.map(c => c.altitude));
            const height = (point.altitude / maxAlt) * 100;
            return (
              <View key={index} style={styles.elevationBar}>
                <View style={[styles.elevationFill, { height: `${height}%` }]} />
                <Text style={styles.elevationLabel}>{(point.altitude / 1000).toFixed(1)}k</Text>
              </View>
            );
          })}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { backgroundColor: '#FFFFFF' },
  mapPlaceholder: {
    width: '100%', height: 300, backgroundColor: '#E5E7EB',
    justifyContent: 'center', alignItems: 'center',
  },
  mapIcon: { fontSize: 48, marginBottom: 8 },
  mapTitle: { fontSize: 18, fontWeight: '600', color: '#374151' },
  mapSubtitle: { fontSize: 14, color: '#6B7280', marginTop: 4 },
  trailInfo: { padding: 16 },
  trailTitle: { fontSize: 16, fontWeight: '600', color: '#111827', marginBottom: 12 },
  waypoint: { flexDirection: 'row', alignItems: 'center', marginBottom: 4 },
  waypointDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: '#2563EB', marginRight: 10 },
  waypointInfo: { flex: 1 },
  waypointName: { fontSize: 14, fontWeight: '500', color: '#111827' },
  waypointAlt: { fontSize: 12, color: '#6B7280' },
  waypointArrow: { fontSize: 16, color: '#9CA3AF', marginLeft: 4 },
  elevationProfile: { padding: 16, borderTopWidth: 1, borderTopColor: '#E5E7EB' },
  elevationTitle: { fontSize: 16, fontWeight: '600', color: '#111827', marginBottom: 12 },
  elevationChart: { flexDirection: 'row', alignItems: 'flex-end', height: 100, gap: 4 },
  elevationBar: { flex: 1, alignItems: 'center' },
  elevationFill: { width: '100%', backgroundColor: '#2563EB', borderRadius: 4, minHeight: 4 },
  elevationLabel: { fontSize: 10, color: '#6B7280', marginTop: 4 },
});
