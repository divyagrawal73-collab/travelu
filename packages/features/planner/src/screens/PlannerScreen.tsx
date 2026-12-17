import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, ActivityIndicator, Alert } from 'react-native';
import { colors, spacing, typography } from '@travelu/ui';
import { PlannerAgent } from '@travelu/ai';
import { formatCurrency } from '@travelu/core';

interface TripFormData {
  destination: string;
  duration: string;
  budget: string;
  interests: string[];
  fitnessLevel: string;
}

export function PlannerScreen() {
  const [formData, setFormData] = useState<TripFormData>({
    destination: '',
    duration: '',
    budget: '',
    interests: [],
    fitnessLevel: 'intermediate',
  });
  const [loading, setLoading] = useState(false);
  const [itinerary, setItinerary] = useState<any>(null);

  const plannerAgent = new PlannerAgent();

  const handleGenerate = async () => {
    if (!formData.destination || !formData.duration) {
      Alert.alert('Error', 'Please fill in destination and duration');
      return;
    }

    setLoading(true);
    try {
      const result = await plannerAgent.generateItinerary(
        `${formData.destination} trek for ${formData.duration} days with ${formData.fitnessLevel} fitness level`
      );
      setItinerary(result);
    } catch (error) {
      Alert.alert('Error', 'Failed to generate itinerary');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Plan Your Nepal Adventure</Text>

      <View style={styles.form}>
        <Text style={styles.label}>Destination</Text>
        <TextInput
          style={styles.input}
          value={formData.destination}
          onChangeText={(text) => setFormData({ ...formData, destination: text })}
          placeholder="e.g., Everest Base Camp, Annapurna Circuit"
          placeholderTextColor={colors.textMuted}
        />

        <Text style={styles.label}>Duration (days)</Text>
        <TextInput
          style={styles.input}
          value={formData.duration}
          onChangeText={(text) => setFormData({ ...formData, duration: text })}
          placeholder="e.g., 14"
          placeholderTextColor={colors.textMuted}
          keyboardType="numeric"
        />

        <Text style={styles.label}>Budget (NPR)</Text>
        <TextInput
          style={styles.input}
          value={formData.budget}
          onChangeText={(text) => setFormData({ ...formData, budget: text })}
          placeholder="e.g., 100000"
          placeholderTextColor={colors.textMuted}
          keyboardType="numeric"
        />

        <TouchableOpacity style={styles.generateButton} onPress={handleGenerate} disabled={loading}>
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.generateButtonText}>Generate Itinerary</Text>
          )}
        </TouchableOpacity>
      </View>

      {itinerary && (
        <View style={styles.result}>
          <Text style={styles.resultTitle}>{itinerary.trip?.name}</Text>
          <Text style={styles.resultSubtitle}>
            {itinerary.trip?.duration} days • {formatCurrency(itinerary.trip?.budget?.total)}
          </Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  title: { ...typography.sizes['2xl'], fontFamily: typography.fonts.bold, color: colors.text, padding: spacing.lg },
  form: { padding: spacing.lg },
  label: { ...typography.sizes.sm, fontFamily: typography.fonts.medium, color: colors.text, marginBottom: spacing.xs },
  input: { backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, borderRadius: 8, padding: spacing.md, ...typography.sizes.base, color: colors.text, marginBottom: spacing.md },
  generateButton: { backgroundColor: colors.primary, borderRadius: 8, padding: spacing.lg, alignItems: 'center', marginTop: spacing.md },
  generateButtonText: { color: '#fff', ...typography.sizes.lg, fontFamily: typography.fonts.semibold },
  result: { padding: spacing.lg, backgroundColor: colors.surface, margin: spacing.lg, borderRadius: 8 },
  resultTitle: { ...typography.sizes.xl, fontFamily: typography.fonts.bold, color: colors.text },
  resultSubtitle: { ...typography.sizes.base, color: colors.textMuted, marginTop: spacing.xs },
});
