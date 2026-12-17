import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Modal } from 'react-native';

const TREKS = [
  { id: 'ebc', name: 'Everest Base Camp', region: 'Everest', diff: 'Hard', days: 14, alt: 5545, emoji: '🏔️', highlights: ['Kala Patthar', 'Namche Bazaar', 'Tengboche'], desc: 'The iconic trek to the foot of the world\'s highest mountain.', permits: ['TIMS', 'Sagarmatha NP'], best: 'Oct-Nov' },
  { id: 'ac', name: 'Annapurna Circuit', region: 'Annapurna', diff: 'Hard', days: 18, alt: 5416, emoji: '⛰️', highlights: ['Thorong La Pass', 'Muktinath', 'Manang'], desc: 'One of the world\'s great long-distance treks.', permits: ['TIMS', 'ACAP'], best: 'Oct-Nov' },
  { id: 'abc', name: 'Annapurna Base Camp', region: 'Annapurna', diff: 'Moderate', days: 10, alt: 4130, emoji: '🌄', highlights: ['ABC Sanctuary', 'Machapuchare', 'Gurung villages'], desc: 'Stunning mountain scenery in a relatively short trek.', permits: ['TIMS', 'ACAP'], best: 'Oct-Nov' },
  { id: 'langtang', name: 'Langtang Valley', region: 'Langtang', diff: 'Moderate', days: 10, alt: 4984, emoji: '🗻', highlights: ['Kyanjin Gompa', 'Tserko Ri', 'Cheese factory'], desc: 'Beautiful valley trek close to Kathmandu.', permits: ['TIMS', 'Langtang NP'], best: 'Oct-Nov' },
  { id: 'poon', name: 'Poon Hill', region: 'Annapurna', diff: 'Easy', days: 5, alt: 3210, emoji: '🌅', highlights: ['Poon Hill sunrise', 'Ghorepani', 'Gurung culture'], desc: 'Perfect short trek with stunning mountain views.', permits: ['TIMS', 'ACAP'], best: 'Year-round' },
  { id: 'manaslu', name: 'Manaslu Circuit', region: 'Manaslu', diff: 'Hard', days: 16, alt: 5106, emoji: '🏔️', highlights: ['Larkya La Pass', 'Manaslu views', 'Remote trails'], desc: 'Remote and challenging around the 8th highest peak.', permits: ['TIMS', 'Manaslu Restricted'], best: 'Oct-Nov' },
];

const DIFF_COLORS: Record<string, string> = { Easy: '#10B981', Moderate: '#F59E0B', Hard: '#EF4444' };

export default function DiscoverScreen() {
  const [selected, setSelected] = useState<any>(null);

  return (
    <ScrollView style={s.container}>
      <Text style={s.title}>🧭 Discover Nepal</Text>
      <Text style={s.sectionTitle}>🥾 Popular Treks</Text>
      {TREKS.map(t => (
        <TouchableOpacity key={t.id} style={s.card} onPress={() => setSelected(t)}>
          <Text style={s.cardEmoji}>{t.emoji}</Text>
          <View style={{ flex: 1 }}>
            <Text style={s.cardName}>{t.name}</Text>
            <Text style={s.cardRegion}>{t.region} Region</Text>
            <View style={s.cardMeta}>
              <View style={[s.diffBadge, { backgroundColor: (DIFF_COLORS[t.diff] || '#6B7280') + '20' }]}>
                <Text style={[s.diffText, { color: DIFF_COLORS[t.diff] || '#6B7280' }]}>{t.diff}</Text>
              </View>
              <Text style={s.metaText}>{t.days}d</Text>
              <Text style={s.metaText}>{t.alt.toLocaleString()}m</Text>
            </View>
          </View>
          <Text style={s.chevron}>›</Text>
        </TouchableOpacity>
      ))}

      <Text style={s.sectionTitle}>📅 Best Time to Visit</Text>
      <View style={s.seasonsCard}>
        <View style={s.season}><Text>🍂</Text><View style={{ flex: 1, marginLeft: 8 }}><Text style={s.seasonName}>Oct-Nov (Autumn)</Text><Text style={s.seasonDesc}>Clear skies, best for trekking</Text></View><Text>⭐⭐⭐⭐⭐</Text></View>
        <View style={s.season}><Text>🌸</Text><View style={{ flex: 1, marginLeft: 8 }}><Text style={s.seasonName}>Mar-May (Spring)</Text><Text style={s.seasonDesc}>Warmer, rhododendrons bloom</Text></View><Text>⭐⭐⭐⭐</Text></View>
        <View style={s.season}><Text>☀️</Text><View style={{ flex: 1, marginLeft: 8 }}><Text style={s.seasonName}>Dec-Feb (Winter)</Text><Text style={s.seasonDesc}>Cold but clear</Text></View><Text>⭐⭐⭐</Text></View>
        <View style={s.season}><Text>🌧️</Text><View style={{ flex: 1, marginLeft: 8 }}><Text style={s.seasonName}>Jun-Sep (Monsoon)</Text><Text style={s.seasonDesc}>Heavy rain, cloudy</Text></View><Text>⭐⭐</Text></View>
      </View>

      <Text style={s.sectionTitle}>💡 Travel Tips</Text>
      <View style={s.tipsCard}>
        <Text style={s.tip}>💰 Budget: $30-50/day (budget), $50-100 (mid-range)</Text>
        <Text style={s.tip}>🍛 Food: Dal Bhat = best value (unlimited refills!)</Text>
        <Text style={s.tip}>🏨 Teahouses $10-30/night on treks</Text>
        <Text style={s.tip}>🚌 Local buses $5-15 between cities</Text>
        <Text style={s.tip}>📱 SIM: Ncell/Nepal Telecom at airport ($5-10)</Text>
        <Text style={s.tip}>🗣️ Namaste = Hello, Dhanyabad = Thank you</Text>
      </View>

      <Modal visible={!!selected} animationType="slide" presentationStyle="pageSheet">
        <ScrollView style={s.modal}>
          {selected && <>
            <View style={s.modalHeader}>
              <Text style={{ fontSize: 56, marginBottom: 8 }}>{selected.emoji}</Text>
              <Text style={s.modalTitle}>{selected.name}</Text>
              <Text style={s.modalRegion}>{selected.region} Region • {selected.best}</Text>
              <TouchableOpacity style={s.closeBtn} onPress={() => setSelected(null)}><Text style={{ fontSize: 18, color: '#6B7280' }}>✕</Text></TouchableOpacity>
            </View>
            <View style={s.modalStats}>
              <View style={s.modalStat}><Text style={s.modalStatVal}>{selected.days}</Text><Text style={s.modalStatLbl}>Days</Text></View>
              <View style={s.modalStat}><Text style={s.modalStatVal}>{selected.alt.toLocaleString()}m</Text><Text style={s.modalStatLbl}>Max Alt</Text></View>
              <View style={s.modalStat}><Text style={[s.modalStatVal, { color: DIFF_COLORS[selected.diff] }]}>{selected.diff}</Text><Text style={s.modalStatLbl}>Difficulty</Text></View>
            </View>
            <Text style={s.modalSection}>About</Text><Text style={s.modalText}>{selected.desc}</Text>
            <Text style={s.modalSection}>Highlights</Text>
            {selected.highlights.map((h: string, i: number) => <Text key={i} style={s.modalListItem}>✨ {h}</Text>)}
            <Text style={s.modalSection}>Permits Required</Text>
            {selected.permits.map((p: string, i: number) => <Text key={i} style={s.modalListItem}>📋 {p}</Text>)}
            <TouchableOpacity style={s.planBtn} onPress={() => setSelected(null)}><Text style={s.planBtnText}>Plan This Trek →</Text></TouchableOpacity>
          </>}
        </ScrollView>
      </Modal>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  title: { fontSize: 22, fontWeight: 'bold', color: '#111', padding: 16, paddingBottom: 4 },
  sectionTitle: { fontSize: 16, fontWeight: '600', color: '#111', paddingHorizontal: 16, marginTop: 12, marginBottom: 8 },
  card: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F9FAFB', marginHorizontal: 16, marginBottom: 8, padding: 14, borderRadius: 12, borderWidth: 1, borderColor: '#E5E7EB' },
  cardEmoji: { fontSize: 32, marginRight: 10 },
  cardName: { fontSize: 15, fontWeight: '600', color: '#111' },
  cardRegion: { fontSize: 12, color: '#6B7280', marginTop: 1 },
  cardMeta: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 4 },
  diffBadge: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 4 },
  diffText: { fontSize: 11, fontWeight: '600' },
  metaText: { fontSize: 12, color: '#6B7280' },
  chevron: { fontSize: 22, color: '#9CA3AF' },
  seasonsCard: { marginHorizontal: 16, backgroundColor: '#F9FAFB', borderRadius: 12, padding: 10, borderWidth: 1, borderColor: '#E5E7EB' },
  season: { flexDirection: 'row', alignItems: 'center', paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: '#F3F4F6' },
  seasonName: { fontSize: 14, fontWeight: '500', color: '#111' },
  seasonDesc: { fontSize: 12, color: '#6B7280' },
  tipsCard: { marginHorizontal: 16, marginBottom: 32, backgroundColor: '#EFF6FF', borderRadius: 12, padding: 14, borderWidth: 1, borderColor: '#BFDBFE' },
  tip: { fontSize: 13, color: '#1E40AF', marginBottom: 5, lineHeight: 18 },
  modal: { flex: 1, backgroundColor: '#fff', padding: 16 },
  modalHeader: { alignItems: 'center', paddingTop: 20, marginBottom: 16 },
  modalTitle: { fontSize: 22, fontWeight: 'bold', color: '#111', textAlign: 'center' },
  modalRegion: { fontSize: 14, color: '#6B7280', marginTop: 4 },
  closeBtn: { position: 'absolute', top: 20, right: 0, width: 32, height: 32, borderRadius: 16, backgroundColor: '#F3F4F6', justifyContent: 'center', alignItems: 'center' },
  modalStats: { flexDirection: 'row', justifyContent: 'space-around', backgroundColor: '#F9FAFB', borderRadius: 12, padding: 14, marginBottom: 16 },
  modalStat: { alignItems: 'center' },
  modalStatVal: { fontSize: 18, fontWeight: 'bold', color: '#111' },
  modalStatLbl: { fontSize: 12, color: '#6B7280', marginTop: 2 },
  modalSection: { fontSize: 16, fontWeight: '600', color: '#111', marginTop: 12, marginBottom: 6 },
  modalText: { fontSize: 14, color: '#374151', lineHeight: 20 },
  modalListItem: { fontSize: 14, color: '#374151', marginBottom: 4, lineHeight: 20 },
  planBtn: { backgroundColor: '#2563EB', borderRadius: 10, padding: 14, alignItems: 'center', marginTop: 20, marginBottom: 40 },
  planBtnText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});
