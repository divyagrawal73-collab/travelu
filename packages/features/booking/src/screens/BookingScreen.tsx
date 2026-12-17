import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, spacing, typography } from '@travelu/ui';

export function BookingScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bookings</Text>
      <Text style={styles.subtitle}>Flight and hotel search coming soon</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, justifyContent: 'center', alignItems: 'center' },
  title: { ...typography.sizes['2xl'], fontFamily: typography.fonts.bold, color: colors.text },
  subtitle: { ...typography.sizes.base, color: colors.textMuted, marginTop: spacing.sm },
});
