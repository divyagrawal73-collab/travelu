import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

interface Location {
  latitude: number;
  longitude: number;
  altitude: number;
  timestamp: number;
}

interface GPSTrackerProps {
  onLocationUpdate?: (location: Location) => void;
}

export function GPSTracker({ onLocationUpdate }: GPSTrackerProps) {
  const [tracking, setTracking] = useState(false);
  const [currentLocation, setCurrentLocation] = useState<Location | null>(null);
  const [distance, setDistance] = useState(0);
  const [duration, setDuration] = useState(0);
  const [locations, setLocations] = useState<Location[]>([]);
  const startTimeRef = useRef<number | null>(null);
  const lastLocationRef = useRef<Location | null>(null);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

    if (tracking) {
      startTimeRef.current = Date.now();

      interval = setInterval(() => {
        if (startTimeRef.current) {
          setDuration(Math.floor((Date.now() - startTimeRef.current) / 1000));
        }
      }, 1000);

      // Simulate GPS updates (in real app, use expo-location)
      const mockLocation = () => {
        const baseLat = 27.9881;
        const baseLng = 86.925;
        const newLoc: Location = {
          latitude: baseLat + (Math.random() - 0.5) * 0.001,
          longitude: baseLng + (Math.random() - 0.5) * 0.001,
          altitude: 3400 + Math.random() * 50,
          timestamp: Date.now(),
        };

        setCurrentLocation(newLoc);
        onLocationUpdate?.(newLoc);

        if (lastLocationRef.current) {
          const dist = calculateDistance(lastLocationRef.current, newLoc);
          setDistance(prev => prev + dist);
        }

        lastLocationRef.current = newLoc;
        setLocations(prev => [...prev, newLoc]);
      };

      const gpsInterval = setInterval(mockLocation, 5000);
      return () => {
        clearInterval(interval!);
        clearInterval(gpsInterval);
      };
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [tracking]);

  const calculateDistance = (loc1: Location, loc2: Location): number => {
    const R = 6371;
    const dLat = (loc2.latitude - loc1.latitude) * Math.PI / 180;
    const dLon = (loc2.longitude - loc1.longitude) * Math.PI / 180;
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
              Math.cos(loc1.latitude * Math.PI / 180) * Math.cos(loc2.latitude * Math.PI / 180) *
              Math.sin(dLon/2) * Math.sin(dLon/2);
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  };

  const formatDuration = (seconds: number): string => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const toggleTracking = () => {
    if (tracking) {
      setTracking(false);
      startTimeRef.current = null;
      lastLocationRef.current = null;
    } else {
      setDistance(0);
      setDuration(0);
      setLocations([]);
      setTracking(true);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.stats}>
        <View style={styles.stat}>
          <Text style={styles.statValue}>{distance.toFixed(2)}</Text>
          <Text style={styles.statLabel}>km</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statValue}>{formatDuration(duration)}</Text>
          <Text style={styles.statLabel}>Duration</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statValue}>{locations.length}</Text>
          <Text style={styles.statLabel}>Points</Text>
        </View>
      </View>

      {currentLocation && (
        <View style={styles.locationInfo}>
          <Text style={styles.locationText}>
            Lat: {currentLocation.latitude.toFixed(4)}, Lng: {currentLocation.longitude.toFixed(4)}
          </Text>
          <Text style={styles.locationText}>
            Alt: {currentLocation.altitude.toFixed(0)}m
          </Text>
        </View>
      )}

      <TouchableOpacity
        style={[styles.trackingButton, tracking && styles.trackingButtonActive]}
        onPress={toggleTracking}
      >
        <Text style={[styles.trackingText, tracking && styles.trackingTextActive]}>
          {tracking ? 'Stop Tracking' : 'Start Tracking'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, backgroundColor: '#F9FAFB', borderRadius: 12, margin: 16 },
  stats: { flexDirection: 'row', justifyContent: 'space-around', marginBottom: 16 },
  stat: { alignItems: 'center' },
  statValue: { fontSize: 24, fontWeight: 'bold', color: '#111827' },
  statLabel: { fontSize: 12, color: '#6B7280', marginTop: 4 },
  locationInfo: { alignItems: 'center', marginBottom: 16 },
  locationText: { fontSize: 13, color: '#6B7280' },
  trackingButton: {
    backgroundColor: '#2563EB', paddingVertical: 14, borderRadius: 12, alignItems: 'center',
  },
  trackingButtonActive: { backgroundColor: '#EF4444' },
  trackingText: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
  trackingTextActive: { color: '#FFFFFF' },
});
