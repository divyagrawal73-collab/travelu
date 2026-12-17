import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';

const LANGS = [
  { code: 'en', name: 'English', native: 'English', flag: '🇺🇸' },
  { code: 'ne', name: 'Nepali', native: 'नेपाली', flag: '🇳🇵' },
  { code: 'hi', name: 'Hindi', native: 'हिन्दी', flag: '🇮🇳' },
  { code: 'zh', name: 'Chinese', native: '中文', flag: '🇨🇳' },
];

const CURRENCIES = [
  { code: 'NPR', name: 'Nepalese Rupee', symbol: 'Rs' },
  { code: 'USD', name: 'US Dollar', symbol: '$' },
  { code: 'EUR', name: 'Euro', symbol: '€' },
  { code: 'INR', name: 'Indian Rupee', symbol: '₹' },
  { code: 'CNY', name: 'Chinese Yuan', symbol: '¥' },
];

export default function SettingsScreen() {
  const [lang, setLang] = useState('en');
  const [curr, setCurr] = useState('NPR');
  const [notif, setNotif] = useState(true);
  const [offline, setOffline] = useState(true);

  return (
    <ScrollView style={s.container}>
      <Text style={s.title}>⚙️ Settings</Text>

      <Text style={s.sectionTitle}>LANGUAGE</Text>
      <View style={s.card}>
        {LANGS.map(l => (
          <TouchableOpacity key={l.code} style={[s.option, lang === l.code && s.optionActive]} onPress={() => setLang(l.code)}>
            <Text style={s.flag}>{l.flag}</Text>
            <View style={{ flex: 1 }}><Text style={s.optionText}>{l.native}</Text><Text style={s.optionSub}>{l.name}</Text></View>
            {lang === l.code && <Text style={s.check}>✓</Text>}
          </TouchableOpacity>
        ))}
      </View>

      <Text style={s.sectionTitle}>CURRENCY</Text>
      <View style={s.card}>
        {CURRENCIES.map(c => (
          <TouchableOpacity key={c.code} style={[s.option, curr === c.code && s.optionActive]} onPress={() => setCurr(c.code)}>
            <Text style={s.symbol}>{c.symbol}</Text>
            <View style={{ flex: 1 }}><Text style={s.optionText}>{c.name}</Text><Text style={s.optionSub}>{c.code}</Text></View>
            {curr === c.code && <Text style={s.check}>✓</Text>}
          </TouchableOpacity>
        ))}
      </View>

      <Text style={s.sectionTitle}>PREFERENCES</Text>
      <View style={s.card}>
        <TouchableOpacity style={s.toggleRow} onPress={() => setNotif(!notif)}>
          <View style={{ flex: 1 }}><Text style={s.toggleTitle}>Push Notifications</Text><Text style={s.toggleDesc}>Weather alerts, safety warnings</Text></View>
          <View style={[s.toggle, notif && s.toggleActive]}><Text style={[s.toggleText, notif && { color: '#fff' }]}>{notif ? 'ON' : 'OFF'}</Text></View>
        </TouchableOpacity>
        <TouchableOpacity style={s.toggleRow} onPress={() => setOffline(!offline)}>
          <View style={{ flex: 1 }}><Text style={s.toggleTitle}>Offline Mode</Text><Text style={s.toggleDesc}>Download maps for offline use</Text></View>
          <View style={[s.toggle, offline && s.toggleActive]}><Text style={[s.toggleText, offline && { color: '#fff' }]}>{offline ? 'ON' : 'OFF'}</Text></View>
        </TouchableOpacity>
      </View>

      <Text style={s.sectionTitle}>AI MODEL</Text>
      <View style={s.card}>
        <View style={s.modelInfo}>
          <Text style={s.modelName}>Llama 3.1 8B (4-bit)</Text>
          <Text style={s.modelSize}>~4.7GB • On-device inference</Text>
          <Text style={s.modelStatus}>✅ Ready</Text>
        </View>
        <View style={s.modelStats}>
          <View style={s.modelStat}><Text style={s.modelStatVal}>8B</Text><Text style={s.modelStatLbl}>Parameters</Text></View>
          <View style={s.modelStat}><Text style={s.modelStatVal}>Q4</Text><Text style={s.modelStatLbl}>Quantized</Text></View>
          <View style={s.modelStat}><Text style={s.modelStatVal}>100%</Text><Text style={s.modelStatLbl}>Offline</Text></View>
        </View>
      </View>

      <Text style={s.sectionTitle}>EMERGENCY CONTACTS</Text>
      <View style={s.card}>
        <View style={s.contact}><Text style={s.contactIcon}>🚔</Text><View style={{ flex: 1 }}><Text style={s.contactName}>Police</Text></View><Text style={s.contactNum}>100</Text></View>
        <View style={s.contact}><Text style={s.contactIcon}>🚑</Text><View style={{ flex: 1 }}><Text style={s.contactName}>Ambulance</Text></View><Text style={s.contactNum}>102</Text></View>
        <View style={s.contact}><Text style={s.contactIcon}>🚁</Text><View style={{ flex: 1 }}><Text style={s.contactName}>Helicopter Rescue</Text></View><Text style={s.contactNum}>+977-1-4700500</Text></View>
        <View style={s.contact}><Text style={s.contactIcon}>📞</Text><View style={{ flex: 1 }}><Text style={s.contactName}>Tourism Helpline</Text></View><Text style={s.contactNum}>1166</Text></View>
      </View>

      <Text style={s.sectionTitle}>ABOUT</Text>
      <View style={s.card}>
        <View style={s.aboutHeader}>
          <Text style={{ fontSize: 32, marginRight: 10 }}>🏔️</Text>
          <View><Text style={s.aboutTitle}>Travelu</Text><Text style={s.aboutVersion}>Version 1.0.0</Text></View>
        </View>
        <Text style={s.aboutDesc}>Free & Open Source AI Travel Companion for Nepal</Text>
        <Text style={s.aboutFooter}>Made with ❤️ in Nepal 🇳🇵</Text>
      </View>
      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  title: { fontSize: 22, fontWeight: 'bold', color: '#111', padding: 16, paddingBottom: 4 },
  sectionTitle: { fontSize: 11, fontWeight: '600', color: '#6B7280', textTransform: 'uppercase', letterSpacing: 1, paddingHorizontal: 16, marginTop: 12, marginBottom: 6 },
  card: { backgroundColor: '#F9FAFB', marginHorizontal: 16, borderRadius: 12, borderWidth: 1, borderColor: '#E5E7EB', overflow: 'hidden' },
  option: { flexDirection: 'row', alignItems: 'center', padding: 12, borderBottomWidth: 1, borderBottomColor: '#F3F4F6' },
  optionActive: { backgroundColor: '#EFF6FF' },
  flag: { fontSize: 22, marginRight: 10 },
  symbol: { fontSize: 16, fontWeight: '600', color: '#111', width: 28, textAlign: 'center', marginRight: 10 },
  optionText: { fontSize: 15, fontWeight: '500', color: '#111' },
  optionSub: { fontSize: 12, color: '#6B7280' },
  check: { fontSize: 16, color: '#2563EB', fontWeight: 'bold' },
  toggleRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 12, borderBottomWidth: 1, borderBottomColor: '#F3F4F6' },
  toggleTitle: { fontSize: 14, fontWeight: '500', color: '#111' },
  toggleDesc: { fontSize: 12, color: '#6B7280', marginTop: 1 },
  toggle: { width: 48, height: 26, borderRadius: 13, backgroundColor: '#E5E7EB', justifyContent: 'center', alignItems: 'center' },
  toggleActive: { backgroundColor: '#2563EB' },
  toggleText: { fontSize: 11, fontWeight: '600', color: '#6B7280' },
  modelInfo: { padding: 12, borderBottomWidth: 1, borderBottomColor: '#F3F4F6' },
  modelName: { fontSize: 15, fontWeight: '600', color: '#111' },
  modelSize: { fontSize: 12, color: '#6B7280', marginTop: 2 },
  modelStatus: { fontSize: 13, color: '#059669', marginTop: 4 },
  modelStats: { flexDirection: 'row', justifyContent: 'space-around', padding: 12 },
  modelStat: { alignItems: 'center' },
  modelStatVal: { fontSize: 18, fontWeight: 'bold', color: '#111' },
  modelStatLbl: { fontSize: 11, color: '#6B7280', marginTop: 2 },
  contact: { flexDirection: 'row', alignItems: 'center', padding: 12, borderBottomWidth: 1, borderBottomColor: '#F3F4F6' },
  contactIcon: { fontSize: 20, marginRight: 10 },
  contactName: { fontSize: 14, fontWeight: '500', color: '#111' },
  contactNum: { fontSize: 13, color: '#2563EB', fontWeight: '500' },
  aboutHeader: { flexDirection: 'row', alignItems: 'center', padding: 12, borderBottomWidth: 1, borderBottomColor: '#F3F4F6' },
  aboutTitle: { fontSize: 17, fontWeight: 'bold', color: '#111' },
  aboutVersion: { fontSize: 12, color: '#6B7280' },
  aboutDesc: { padding: 12, paddingBottom: 4, fontSize: 13, color: '#374151' },
  aboutFooter: { padding: 12, textAlign: 'center', fontSize: 13, color: '#6B7280' },
});
