import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';

type MapView = 'trails' | 'tiles' | 'tracking';

const TRAILS = [
  { id: 'ebc', name: 'Everest Base Camp', waypoints: ['Lukla (2,860m)', 'Namche (3,440m)', 'Tengboche (3,860m)', 'Dingboche (4,410m)', 'Lobuche (4,940m)', 'Gorak Shep (5,164m)', 'EBC (5,364m)'] },
  { id: 'abc', name: 'Annapurna Base Camp', waypoints: ['Nayapul (1,070m)', 'Ghorepani (2,860m)', 'Tadapani (2,630m)', 'Chhomrong (2,170m)', 'Machapuchare BC (3,700m)', 'ABC (4,130m)'] },
  { id: 'langtang', name: 'Langtang Valley', waypoints: ['Syabrubesi (1,550m)', 'Lama Hotel (2,380m)', 'Langtang Village (3,430m)', 'Kyanjin Gompa (3,870m)', 'Tserko Ri (4,984m)'] },
];

const TILES = [
  { id: 'kathmandu', name: 'Kathmandu Valley', size: '45MB', downloaded: true },
  { id: 'everest', name: 'Everest Region', size: '95MB', downloaded: true },
  { id: 'annapurna', name: 'Annapurna Region', size: '120MB', downloaded: false },
  { id: 'langtang', name: 'Langtang Region', size: '65MB', downloaded: false },
  { id: 'manaslu', name: 'Manaslu Region', size: '80MB', downloaded: false },
  { id: 'mustang', name: 'Upper Mustang', size: '55MB', downloaded: false },
];

export default function MapScreen() {
  const [view, setView] = useState<MapView>('trails');
  const [selectedTrail, setSelectedTrail] = useState(TRAILS[0]);

  return (
    <View style={s.container}>
      <Text style={s.title}>🗺️ Offline Maps</Text>
      <View style={s.tabs}>
        {(['trails', 'tiles', 'tracking'] as MapView[]).map(v => (
          <TouchableOpacity key={v} style={[s.tab, view === v && s.tabActive]} onPress={() => setView(v)}>
            <Text style={[s.tabText, view === v && s.tabTextActive]}>{v === 'trails' ? '🏔️ Trails' : v === 'tiles' ? '📦 Tiles' : '📍 GPS'}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView style={s.content}>
        {view === 'trails' && (
          <>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={s.chipScroll}>
              {TRAILS.map(t => (
                <TouchableOpacity key={t.id} style={[s.chip, selectedTrail.id === t.id && s.chipActive]} onPress={() => setSelectedTrail(t)}>
                  <Text style={[s.chipText, selectedTrail.id === t.id && s.chipTextActive]}>{t.name}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
            <View style={s.mapPlaceholder}>
              <Text style={{ fontSize: 48 }}>🗺️</Text>
              <Text style={s.mapTitle}>{selectedTrail.name}</Text>
              <Text style={s.mapSub}>Offline map with waypoints</Text>
            </View>
            <View style={s.waypointList}>
              <Text style={s.sectionTitle}>📍 Waypoints</Text>
              {selectedTrail.waypoints.map((w, i) => (
                <View key={i} style={s.waypoint}><Text style={s.waypointDot}>●</Text><Text style={s.waypointText}>{w}</Text></View>
              ))}
            </View>
          </>
        )}

        {view === 'tiles' && (
          <>
            <Text style={s.sectionTitle}>📦 Downloaded: 140MB / 460MB</Text>
            {TILES.map(t => (
              <View key={t.id} style={s.tileCard}>
                <View style={{ flex: 1 }}><Text style={s.tileName}>{t.name}</Text><Text style={s.tileSize}>{t.size}</Text></View>
                <View style={[s.tileBadge, t.downloaded && s.tileBadgeActive]}>
                  <Text style={[s.tileBadgeText, t.downloaded && s.tileBadgeTextActive]}>{t.downloaded ? '✓ Saved' : 'Download'}</Text>
                </View>
              </View>
            ))}
          </>
        )}

        {view === 'tracking' && (
          <View style={s.trackingSection}>
            <View style={s.trackingCard}>
              <View style={s.trackingStats}>
                <View style={s.stat}><Text style={s.statValue}>0.00</Text><Text style={s.statLabel}>km</Text></View>
                <View style={s.stat}><Text style={s.statValue}>00:00:00</Text><Text style={s.statLabel}>Duration</Text></View>
                <View style={s.stat}><Text style={s.statValue}>0</Text><Text style={s.statLabel}>Points</Text></View>
              </View>
              <TouchableOpacity style={s.trackBtn}><Text style={s.trackBtnText}>Start Tracking 📍</Text></TouchableOpacity>
            </View>
            <View style={s.infoCard}>
              <Text style={s.sectionTitle}>📍 GPS Tracking Features</Text>
              <Text style={s.infoItem}>✅ Real-time location on map</Text>
              <Text style={s.infoItem}>✅ Distance & duration tracking</Text>
              <Text style={s.infoItem}>✅ Elevation recording</Text>
              <Text style={s.infoItem}>✅ Offline GPS (no internet needed)</Text>
              <Text style={s.infoItem}>✅ Emergency location sharing</Text>
            </View>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  title: { fontSize: 22, fontWeight: 'bold', color: '#111', padding: 16, paddingBottom: 8 },
  tabs: { flexDirection: 'row', paddingHorizontal: 16, gap: 8, marginBottom: 8 },
  tab: { paddingVertical: 10, paddingHorizontal: 16, borderRadius: 8, backgroundColor: '#F3F4F6' },
  tabActive: { backgroundColor: '#2563EB' },
  tabText: { fontSize: 14, color: '#374151', fontWeight: '500' },
  tabTextActive: { color: '#fff' },
  content: { flex: 1 },
  chipScroll: { paddingHorizontal: 16, paddingVertical: 8 },
  chip: { backgroundColor: '#F3F4F6', borderRadius: 16, paddingHorizontal: 14, paddingVertical: 8, marginRight: 8, borderWidth: 1, borderColor: '#E5E7EB' },
  chipActive: { backgroundColor: '#EFF6FF', borderColor: '#2563EB' },
  chipText: { fontSize: 13, color: '#374151', fontWeight: '500' },
  chipTextActive: { color: '#2563EB' },
  mapPlaceholder: { height: 200, backgroundColor: '#E5E7EB', justifyContent: 'center', alignItems: 'center', marginHorizontal: 16, borderRadius: 12 },
  mapTitle: { fontSize: 18, fontWeight: '600', color: '#374151', marginTop: 8 },
  mapSub: { fontSize: 13, color: '#6B7280' },
  waypointList: { padding: 16 },
  sectionTitle: { fontSize: 16, fontWeight: '600', color: '#111', marginBottom: 8 },
  waypoint: { flexDirection: 'row', alignItems: 'center', marginBottom: 6 },
  waypointDot: { color: '#2563EB', marginRight: 8, fontSize: 10 },
  waypointText: { fontSize: 14, color: '#374151' },
  tileCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F9FAFB', marginHorizontal: 16, marginBottom: 8, padding: 14, borderRadius: 10, borderWidth: 1, borderColor: '#E5E7EB' },
  tileName: { fontSize: 15, fontWeight: '600', color: '#111' },
  tileSize: { fontSize: 13, color: '#6B7280' },
  tileBadge: { backgroundColor: '#2563EB', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 6 },
  tileBadgeActive: { backgroundColor: '#D1FAE5' },
  tileBadgeText: { color: '#fff', fontWeight: '600', fontSize: 13 },
  tileBadgeTextActive: { color: '#065F46' },
  trackingSection: { padding: 16 },
  trackingCard: { backgroundColor: '#F9FAFB', borderRadius: 12, padding: 16, borderWidth: 1, borderColor: '#E5E7EB' },
  trackingStats: { flexDirection: 'row', justifyContent: 'space-around', marginBottom: 16 },
  stat: { alignItems: 'center' },
  statValue: { fontSize: 20, fontWeight: 'bold', color: '#111' },
  statLabel: { fontSize: 12, color: '#6B7280', marginTop: 2 },
  trackBtn: { backgroundColor: '#2563EB', borderRadius: 10, padding: 14, alignItems: 'center' },
  trackBtnText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  infoCard: { marginTop: 16, backgroundColor: '#F9FAFB', borderRadius: 12, padding: 16, borderWidth: 1, borderColor: '#E5E7EB' },
  infoItem: { fontSize: 14, color: '#059669', marginBottom: 6 },
});
