import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TextInput, TouchableOpacity } from 'react-native';
import { colors, spacing, typography } from '@travelu/ui';
import { AssistantAgent } from '@travelu/ai';
import type { ChatMessage } from '@travelu/core';

export function ChatScreen() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const assistant = new AssistantAgent();

  const handleSend = async () => {
    if (!input.trim()) return;
    const userMsg: ChatMessage = { id: Date.now().toString(), sessionId: '1', role: 'user', content: input, agent: 'assistant', timestamp: Date.now() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    const response = await assistant.respond(input);
    const assistantMsg: ChatMessage = { id: (Date.now() + 1).toString(), sessionId: '1', role: 'assistant', content: response, agent: 'assistant', timestamp: Date.now() };
    setMessages(prev => [...prev, assistantMsg]);
  };

  return (
    <View style={styles.container}>
      <FlatList data={messages} keyExtractor={item => item.id} renderItem={({ item }) => (
        <View style={[styles.message, item.role === 'user' ? styles.userMessage : styles.assistantMessage]}>
          <Text style={styles.messageText}>{item.content}</Text>
        </View>
      )} />
      <View style={styles.inputBar}>
        <TextInput style={styles.input} value={input} onChangeText={setInput} placeholder="Ask about Nepal..." placeholderTextColor={colors.textMuted} />
        <TouchableOpacity style={styles.sendButton} onPress={handleSend}>
          <Text style={styles.sendText}>Send</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  message: { padding: spacing.md, marginHorizontal: spacing.lg, marginVertical: spacing.xs, borderRadius: 8, maxWidth: '80%' },
  userMessage: { backgroundColor: colors.primary, alignSelf: 'flex-end' },
  assistantMessage: { backgroundColor: colors.surface, alignSelf: 'flex-start' },
  messageText: { color: colors.text, ...typography.sizes.base },
  inputBar: { flexDirection: 'row', padding: spacing.md, borderTopWidth: 1, borderTopColor: colors.border },
  input: { flex: 1, backgroundColor: colors.surface, borderRadius: 8, padding: spacing.md, ...typography.sizes.base, color: colors.text },
  sendButton: { backgroundColor: colors.primary, borderRadius: 8, padding: spacing.md, marginLeft: spacing.sm },
  sendText: { color: '#fff', fontFamily: typography.fonts.semibold },
});
