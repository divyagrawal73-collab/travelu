import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';

interface TileRegion {
  id: string;
  name: string;
  bounds: { north: number; south: number; east: number; west: number };
  zoomLevels: string;
  sizeMB: number;
  downloaded: boolean;
  lastUpdated?: string;
}

const TILE_REGIONS: TileRegion[] = [
  {
    id: 'kathmandu-valley',
    name: 'Kathmandu Valley',
    bounds: { north: 27.85, south: 27.65, east: 85.55, west: 85.25 },
    zoomLevels: '0-14',
    sizeMB: 45,
    downloaded: true,
    lastUpdated: '2026-06-01',
  },
  {
    id: 'everest-region',
    name: 'Everest Region',
    bounds: { north: 28.10, south: 27.70, east: 87.10, west: 86.50 },
    zoomLevels: '0-14',
    sizeMB: 95,
    downloaded: true,
    lastUpdated: '2026-06-01',
  },
  {
    id: 'annapurna-region',
    name: 'Annapurna Region',
    bounds: { north: 28.80, south: 28.20, east: 84.50, west: 83.50 },
    zoomLevels: '0-14',
    sizeMB: 120,
    downloaded: false,
  },
  {
    id: 'langtang-region',
    name: 'Langtang Region',
    bounds: { north: 28.30, south: 27.90, east: 85.70, west: 85.20 },
    zoomLevels: '0-14',
    sizeMB: 65,
    downloaded: false,
  },
  {
    id: 'manaslu-region',
    name: 'Manaslu Region',
    bounds: { north: 28.70, south: 28.20, east: 84.90, west: 84.40 },
    zoomLevels: '0-14',
    sizeMB: 80,
    downloaded: false,
  },
  {
    id: 'mustang-region',
    name: 'Upper Mustang',
    bounds: { north: 30.40, south: 29.80, east: 84.20, west: 83.60 },
    zoomLevels: '0-14',
    sizeMB: 55,
    downloaded: false,
  },
];

export function OfflineTileManager() {
  const [regions, setRegions] = useState<TileRegion[]>(TILE_REGIONS);
  const [totalSize, setTotalSize] = useState(0);
  const [downloadedSize, setDownloadedSize] = useState(0);

  useEffect(() => {
    setTotalSize(regions.reduce((sum, r) => sum + r.sizeMB, 0));
    setDownloadedSize(regions.filter(r => r.downloaded).reduce((sum, r) => sum + r.sizeMB, 0));
  }, [regions]);

  const toggleDownload = (id: string) => {
    setRegions(prev => prev.map(r =>
      r.id === id ? { ...r, downloaded: !r.downloaded, lastUpdated: new Date().toISOString().split('T')[0] } : r
    ));
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Offline Map Tiles</Text>
        <Text style={styles.subtitle}>
          {downloadedSize}MB / {totalSize}MB downloaded
        </Text>
      </View>

      <ScrollView style={styles.list}>
        {regions.map(region => (
          <View key={region.id} style={styles.regionCard}>
            <View style={styles.regionInfo}>
              <Text style={styles.regionName}>{region.name}</Text>
              <Text style={styles.regionMeta}>
                {region.zoomLevels} zoom • {region.sizeMB}MB
              </Text>
              {region.downloaded && region.lastUpdated && (
                <Text style={styles.regionUpdated}>Updated: {region.lastUpdated}</Text>
              )}
            </View>

            <TouchableOpacity
              style={[styles.downloadButton, region.downloaded && styles.downloadButtonActive]}
              onPress={() => toggleDownload(region.id)}
            >
              <Text style={[styles.downloadText, region.downloaded && styles.downloadTextActive]}>
                {region.downloaded ? '✓ Saved' : 'Download'}
              </Text>
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          💡 Tiles are stored locally for offline use
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  header: { padding: 16, borderBottomWidth: 1, borderBottomColor: '#E5E7EB' },
  title: { fontSize: 20, fontWeight: 'bold', color: '#111827' },
  subtitle: { fontSize: 14, color: '#6B7280', marginTop: 4 },
  list: { flex: 1, padding: 16 },
  regionCard: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    backgroundColor: '#F9FAFB', padding: 14, borderRadius: 12, marginBottom: 8,
    borderWidth: 1, borderColor: '#E5E7EB',
  },
  regionInfo: { flex: 1 },
  regionName: { fontSize: 16, fontWeight: '600', color: '#111827' },
  regionMeta: { fontSize: 13, color: '#6B7280', marginTop: 2 },
  regionUpdated: { fontSize: 12, color: '#059669', marginTop: 2 },
  downloadButton: {
    backgroundColor: '#2563EB', paddingHorizontal: 14, paddingVertical: 8, borderRadius: 8,
  },
  downloadButtonActive: { backgroundColor: '#D1FAE5' },
  downloadText: { color: '#FFFFFF', fontWeight: '600', fontSize: 14 },
  downloadTextActive: { color: '#065F46' },
  footer: { padding: 16, borderTopWidth: 1, borderTopColor: '#E5E7EB' },
  footerText: { fontSize: 13, color: '#6B7280', textAlign: 'center' },
});
