import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface SeasonInfo {
  season: string;
  months: string;
  temperature: string;
  rainfall: string;
  bestFor: string[];
  description: string;
}

interface SeasonGuideProps {
  seasons: SeasonInfo[];
}

const SEASON_EMOJIS: Record<string, string> = {
  spring: '🌸',
  summer: '☀️',
  autumn: '🍂',
  winter: '❄️',
};

export function SeasonGuide({ seasons }: SeasonGuideProps) {
  return (
    <View style={styles.container}>
      {seasons.map((season) => (
        <View key={season.season} style={styles.seasonCard}>
          <View style={styles.header}>
            <Text style={styles.emoji}>{SEASON_EMOJIS[season.season] || '📅'}</Text>
            <View style={styles.headerText}>
              <Text style={styles.name}>{season.season.charAt(0).toUpperCase() + season.season.slice(1)}</Text>
              <Text style={styles.months}>{season.months}</Text>
            </View>
          </View>
          <Text style={styles.description}>{season.description}</Text>
          <View style={styles.details}>
            <View style={styles.detailItem}>
              <Text style={styles.detailLabel}>Temp</Text>
              <Text style={styles.detailValue}>{season.temperature}</Text>
            </View>
            <View style={styles.detailItem}>
              <Text style={styles.detailLabel}>Rain</Text>
              <Text style={styles.detailValue}>{season.rainfall}</Text>
            </View>
          </View>
          <View style={styles.bestFor}>
            <Text style={styles.bestForLabel}>Best for:</Text>
            <View style={styles.tags}>
              {season.bestFor.map((item) => (
                <View key={item} style={styles.tag}>
                  <Text style={styles.tagText}>{item}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 12,
  },
  seasonCard: {
    backgroundColor: '#F9FAFB',
    borderRadius: 10,
    padding: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  emoji: {
    fontSize: 24,
    marginRight: 10,
  },
  headerText: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111',
  },
  months: {
    fontSize: 12,
    color: '#6B7280',
  },
  description: {
    fontSize: 13,
    color: '#374151',
    lineHeight: 18,
    marginBottom: 8,
  },
  details: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 8,
  },
  detailItem: {
    flexDirection: 'row',
    gap: 4,
  },
  detailLabel: {
    fontSize: 12,
    color: '#6B7280',
  },
  detailValue: {
    fontSize: 12,
    fontWeight: '500',
    color: '#374151',
  },
  bestFor: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  bestForLabel: {
    fontSize: 12,
    color: '#6B7280',
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 4,
  },
  tag: {
    backgroundColor: '#EFF6FF',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  tagText: {
    fontSize: 11,
    color: '#2563EB',
  },
});
