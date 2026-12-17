import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { OfflineMapManager } from '../components/OfflineMapManager';
import { GPSTracker } from '../components/GPSTracker';

type MapView = 'map' | 'offline' | 'tracking';

export function MapScreen() {
  const [view, setView] = useState<MapView>('offline');

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>🗺️ Maps</Text>
        <View style={styles.tabs}>
          <TouchableOpacity
            style={[styles.tab, view === 'offline' && styles.activeTab]}
            onPress={() => setView('offline')}
          >
            <Text style={[styles.tabText, view === 'offline' && styles.activeTabText]}>Offline</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, view === 'tracking' && styles.activeTab]}
            onPress={() => setView('tracking')}
          >
            <Text style={[styles.tabText, view === 'tracking' && styles.activeTabText]}>GPS</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView style={styles.content}>
        {view === 'offline' && <OfflineMapManager />}
        {view === 'tracking' && <GPSTracker />}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  header: { padding: 16, paddingBottom: 0 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#111827', marginBottom: 12 },
  tabs: { flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: '#E5E7EB' },
  tab: { paddingVertical: 12, paddingHorizontal: 20, borderBottomWidth: 2, borderBottomColor: 'transparent' },
  activeTab: { borderBottomColor: '#2563EB' },
  tabText: { fontSize: 15, color: '#6B7280', fontWeight: '500' },
  activeTabText: { color: '#2563EB' },
  content: { flex: 1 },
});
