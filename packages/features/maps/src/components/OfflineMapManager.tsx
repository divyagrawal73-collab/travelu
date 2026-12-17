import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert } from 'react-native';

interface MapRegion {
  id: string;
  name: string;
  sizeMB: number;
  downloaded: boolean;
  downloading?: boolean;
  progress?: number;
}

const NEPAL_REGIONS: Omit<MapRegion, 'downloaded'>[] = [
  { id: 'kathmandu', name: 'Kathmandu Valley', sizeMB: 45 },
  { id: 'pokhara', name: 'Pokhara & Annapurna', sizeMB: 120 },
  { id: 'everest', name: 'Everest Region', sizeMB: 95 },
  { id: 'langtang', name: 'Langtang Region', sizeMB: 65 },
  { id: 'manaslu', name: 'Manaslu Region', sizeMB: 80 },
  { id: 'mustang', name: 'Upper Mustang', sizeMB: 55 },
  { id: 'terai', name: 'Terai Lowlands', sizeMB: 70 },
  { id: 'far-west', name: 'Far Western Nepal', sizeMB: 50 },
];

export function OfflineMapManager() {
  const [regions, setRegions] = useState<MapRegion[]>([]);
  const [totalSize, setTotalSize] = useState(0);
  const [downloadedSize, setDownloadedSize] = useState(0);

  useEffect(() => {
    const initialized = NEPAL_REGIONS.map(r => ({
      ...r,
      downloaded: false,
      progress: 0,
    }));
    setRegions(initialized);
    setTotalSize(initialized.reduce((sum, r) => sum + r.sizeMB, 0));
  }, []);

  const downloadRegion = (regionId: string) => {
    Alert.alert(
      'Download Map',
      `Download offline map for this region?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Download',
          onPress: () => {
            setRegions(prev => prev.map(r =>
              r.id === regionId ? { ...r, downloading: true, progress: 0 } : r
            ));

            // Simulate download progress
            let progress = 0;
            const interval = setInterval(() => {
              progress += 10;
              setRegions(prev => prev.map(r =>
                r.id === regionId
                  ? { ...r, progress: Math.min(progress, 100) }
                  : r
              ));

              if (progress >= 100) {
                clearInterval(interval);
                setRegions(prev => prev.map(r =>
                  r.id === regionId ? { ...r, downloading: false, downloaded: true, progress: 100 } : r
                ));
                setDownloadedSize(prev => {
                  const region = regions.find(r => r.id === regionId);
                  return prev + (region?.sizeMB || 0);
                });
              }
            }, 200);
          },
        },
      ]
    );
  };

  const deleteRegion = (regionId: string) => {
    Alert.alert('Delete Map', 'Remove this offline map?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => {
          setRegions(prev => prev.map(r =>
            r.id === regionId ? { ...r, downloaded: false, progress: 0 } : r
          ));
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Offline Maps</Text>
        <Text style={styles.subtitle}>
          {downloadedSize}MB / {totalSize}MB downloaded
        </Text>
      </View>

      <ScrollView style={styles.list}>
        {regions.map(region => (
          <View key={region.id} style={styles.regionCard}>
            <View style={styles.regionInfo}>
              <Text style={styles.regionName}>{region.name}</Text>
              <Text style={styles.regionSize}>{region.sizeMB}MB</Text>
            </View>

            {region.downloading ? (
              <View style={styles.progressContainer}>
                <View style={[styles.progressBar, { width: `${region.progress}%` }]} />
                <Text style={styles.progressText}>{region.progress}%</Text>
              </View>
            ) : region.downloaded ? (
              <TouchableOpacity
                style={styles.downloadedBadge}
                onPress={() => deleteRegion(region.id)}
              >
                <Text style={styles.downloadedText}>✓ Downloaded</Text>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity
                style={styles.downloadButton}
                onPress={() => downloadRegion(region.id)}
              >
                <Text style={styles.downloadText}>Download</Text>
              </TouchableOpacity>
            )}
          </View>
        ))}
      </ScrollView>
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
    backgroundColor: '#F9FAFB', padding: 16, borderRadius: 12, marginBottom: 8,
    borderWidth: 1, borderColor: '#E5E7EB',
  },
  regionInfo: { flex: 1 },
  regionName: { fontSize: 16, fontWeight: '600', color: '#111827' },
  regionSize: { fontSize: 13, color: '#6B7280', marginTop: 2 },
  downloadButton: {
    backgroundColor: '#2563EB', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 8,
  },
  downloadText: { color: '#FFFFFF', fontWeight: '600', fontSize: 14 },
  downloadedBadge: {
    backgroundColor: '#D1FAE5', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8,
  },
  downloadedText: { color: '#065F46', fontWeight: '500', fontSize: 13 },
  progressContainer: { width: 100, alignItems: 'center' },
  progressBar: {
    height: 4, backgroundColor: '#2563EB', borderRadius: 2, marginBottom: 4,
  },
  progressText: { fontSize: 12, color: '#6B7280' },
});
