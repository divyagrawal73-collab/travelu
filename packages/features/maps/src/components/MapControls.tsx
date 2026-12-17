import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

interface MapControlsProps {
  onCenter?: () => void;
  onZoomIn?: () => void;
  onZoomOut?: () => void;
  onToggleSatellite?: () => void;
  isSatellite?: boolean;
  showTraffic?: boolean;
  onToggleTraffic?: () => void;
}

export function MapControls({
  onCenter,
  onZoomIn,
  onZoomOut,
  onToggleSatellite,
  isSatellite = false,
  showTraffic = false,
  onToggleTraffic,
}: MapControlsProps) {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.controlButton} onPress={onCenter}>
        <Text style={styles.controlIcon}>📍</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.controlButton} onPress={onZoomIn}>
        <Text style={styles.controlIcon}>+</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.controlButton} onPress={onZoomOut}>
        <Text style={styles.controlIcon}>−</Text>
      </TouchableOpacity>

      {onToggleSatellite && (
        <TouchableOpacity
          style={[styles.controlButton, isSatellite && styles.controlButtonActive]}
          onPress={onToggleSatellite}
        >
          <Text style={[styles.controlIcon, isSatellite && styles.controlIconActive]}>
            {isSatellite ? '🛰️' : '🗺️'}
          </Text>
        </TouchableOpacity>
      )}

      {onToggleTraffic && (
        <TouchableOpacity
          style={[styles.controlButton, showTraffic && styles.controlButtonActive]}
          onPress={onToggleTraffic}
        >
          <Text style={[styles.controlIcon, showTraffic && styles.controlIconActive]}>
            🚗
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute', right: 12, top: 100,
    backgroundColor: '#FFFFFF', borderRadius: 12, padding: 4,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1, shadowRadius: 4, elevation: 3,
  },
  controlButton: {
    width: 40, height: 40, borderRadius: 8,
    justifyContent: 'center', alignItems: 'center',
    backgroundColor: '#F9FAFB', marginBottom: 2,
  },
  controlButtonActive: { backgroundColor: '#2563EB' },
  controlIcon: { fontSize: 20, color: '#374151' },
  controlIconActive: { color: '#FFFFFF' },
});
