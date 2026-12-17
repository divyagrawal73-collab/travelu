import React, { useState, useRef, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';

interface Message { id: string; role: 'user' | 'assistant'; content: string }

const QUICK = ['🏔️ Trek advice', '🍛 Food tips', '📋 Permits', '💰 Budget', '🗣️ Phrases', '🚨 Emergency'];

const RESPONSES: Record<string, string> = {
  trek: '🏔️ **Best Treks in Nepal:**\n\n1. Everest Base Camp (14d, Hard) — World-famous trek\n2. Annapurna Circuit (18d, Hard) — Classic with Thorong La Pass\n3. Annapurna Base Camp (10d, Moderate) — Stunning amphitheater\n4. Langtang Valley (10d, Moderate) — Less crowded\n5. Poon Hill (5d, Easy) — Perfect for beginners\n\nBest season: Oct-Nov (Autumn)',
  food: '🍛 **Must-Try Nepali Food:**\n\n• Dal Bhat — Rice & lentils, unlimited refills!\n• Momos — Dumplings with tomato achar\n• Thukpa — Tibetan noodle soup\n• Sel Roti — Sweet rice bread\n• Newari cuisine — Authentic local food\n\nTip: Dal Bhat is the best value meal!',
  permit: '📋 **Nepal Trekking Permits:**\n\n• TIMS Card: Rs 2,000 (all treks)\n• Annapurna CAP: Rs 3,000\n• Sagarmatha NP: Rs 3,000\n• Langtang NP: Rs 3,000\n• Manaslu Restricted: Rs 10,000\n• Upper Mustang: Rs 50,000\n\nGet at Tourism Board offices in Kathmandu/Pokhara.',
  budget: '💰 **Nepal Travel Budget:**\n\nBudget: $30-50/day\nMid-range: $50-100/day\nLuxury: $100+/day\n\nTrekking: $15-25/day meals + teahouse\nPermits: $50-100 total\nTransport: $5-15 between cities',
  phras: '🗣️ **Nepali Phrases:**\n\n• Namaste — Hello\n• Dhanyabad — Thank you\n• Kati ochha? — How much?\n• Mitho cha — It\'s delicious\n• Bato kaha cha? — Where is the trail?\n• Madat garnus — Help!\n\nEk(1) Dui(2) Teen(3) Char(4) Paanch(5)',
  emerg: '🚨 **Emergency Contacts:**\n\n🚔 Police: 100\n🚑 Ambulance: 102\n🚁 Helicopter: +977-1-4700500\n📞 Tourism: 1166\n\n⚠️ Always carry ID & share your itinerary!',
};

export default function AssistantScreen() {
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', role: 'assistant', content: '🏔️ Namaste! I\'m your Travelu AI assistant.\n\nAsk me about:\n• Trek recommendations\n• Cultural tips\n• Permits & logistics\n• Food & restaurants\n• Budget planning\n• Emergency contacts' }
  ]);
  const [input, setInput] = useState('');
  const flatListRef = useRef<FlatList>(null);

  useEffect(() => { flatListRef.current?.scrollToEnd({ animated: true }); }, [messages]);

  const handleSend = (text?: string) => {
    const msg = text || input.trim();
    if (!msg) return;
    setMessages(prev => [...prev, { id: Date.now().toString(), role: 'user', content: msg }]);
    setInput('');

    const key = Object.keys(RESPONSES).find(k => msg.toLowerCase().includes(k));
    const response = key ? RESPONSES[key] : `Thanks for asking about "${msg}". I can help with treks, food, permits, budget, phrases, and emergency info. Try one of the quick buttons below!`;

    setTimeout(() => {
      setMessages(prev => [...prev, { id: (Date.now() + 1).toString(), role: 'assistant', content: response }]);
    }, 300);
  };

  return (
    <KeyboardAvoidingView style={s.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={s.header}><Text style={s.headerTitle}>💬 Travel Assistant</Text></View>
      <FlatList ref={flatListRef} style={s.messages} data={messages} keyExtractor={i => i.id}
        renderItem={({ item }) => (
          <View style={[s.msg, item.role === 'user' ? s.userMsg : s.assistantMsg]}>
            <Text style={[s.msgText, item.role === 'user' && { color: '#fff' }]}>{item.content}</Text>
          </View>
        )}
        ListFooterComponent={messages.length <= 1 ? (
          <View style={s.quickWrap}>
            <Text style={s.quickTitle}>Quick Questions:</Text>
            <View style={s.quickGrid}>{QUICK.map((q, i) => (
              <TouchableOpacity key={i} style={s.quickBtn} onPress={() => handleSend(q)}>
                <Text style={s.quickBtnText}>{q}</Text>
              </TouchableOpacity>
            ))}</View>
          </View>
        ) : null}
      />
      <View style={s.inputBar}>
        <TextInput style={s.input} value={input} onChangeText={setInput} placeholder="Ask about Nepal..." placeholderTextColor="#9CA3AF" onSubmitEditing={() => handleSend()} />
        <TouchableOpacity style={s.sendBtn} onPress={() => handleSend()}><Text style={s.sendText}>→</Text></TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { padding: 16, borderBottomWidth: 1, borderBottomColor: '#E5E7EB' },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: '#111' },
  messages: { flex: 1, padding: 16 },
  msg: { maxWidth: '85%', padding: 12, borderRadius: 12, marginBottom: 8 },
  userMsg: { backgroundColor: '#2563EB', alignSelf: 'flex-end', borderBottomRightRadius: 4 },
  assistantMsg: { backgroundColor: '#F3F4F6', alignSelf: 'flex-start', borderBottomLeftRadius: 4 },
  msgText: { fontSize: 14, color: '#374151', lineHeight: 20 },
  quickWrap: { marginTop: 16 },
  quickTitle: { fontSize: 14, color: '#6B7280', marginBottom: 8, fontWeight: '500' },
  quickGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  quickBtn: { backgroundColor: '#EFF6FF', borderWidth: 1, borderColor: '#BFDBFE', borderRadius: 16, paddingHorizontal: 12, paddingVertical: 8 },
  quickBtnText: { color: '#2563EB', fontSize: 13, fontWeight: '500' },
  inputBar: { flexDirection: 'row', padding: 12, borderTopWidth: 1, borderTopColor: '#E5E7EB' },
  input: { flex: 1, backgroundColor: '#F3F4F6', borderRadius: 20, paddingHorizontal: 16, paddingVertical: 10, fontSize: 15, color: '#111' },
  sendBtn: { backgroundColor: '#2563EB', borderRadius: 20, width: 40, height: 40, justifyContent: 'center', alignItems: 'center', marginLeft: 8 },
  sendText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
});
