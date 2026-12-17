import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Linking } from 'react-native';

interface NewsArticle {
  id: string;
  title: string;
  description: string;
  url: string;
  source: string;
  publishedAt: string;
  category: string;
}

interface NewsFeedProps {
  articles: NewsArticle[];
}

const CATEGORY_COLORS: Record<string, string> = {
  travel: '#2563EB',
  trekking: '#059669',
  culture: '#8B5CF6',
  safety: '#EF4444',
  weather: '#06B6D4',
  general: '#6B7280',
};

export function NewsFeed({ articles }: NewsFeedProps) {
  return (
    <View style={styles.container}>
      {articles.map((article) => (
        <TouchableOpacity
          key={article.id}
          style={styles.article}
          onPress={() => Linking.openURL(article.url)}
        >
          <View style={styles.articleHeader}>
            <View style={[styles.categoryBadge, { backgroundColor: CATEGORY_COLORS[article.category] + '20' }]}>
              <Text style={[styles.categoryText, { color: CATEGORY_COLORS[article.category] }]}>
                {article.category.toUpperCase()}
              </Text>
            </View>
            <Text style={styles.source}>{article.source}</Text>
          </View>
          <Text style={styles.title}>{article.title}</Text>
          <Text style={styles.description} numberOfLines={2}>{article.description}</Text>
          <Text style={styles.time}>{new Date(article.publishedAt).toLocaleDateString()}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 12,
  },
  article: {
    backgroundColor: '#F9FAFB',
    borderRadius: 10,
    padding: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  articleHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  categoryBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  categoryText: {
    fontSize: 10,
    fontWeight: '600',
  },
  source: {
    fontSize: 11,
    color: '#9CA3AF',
  },
  title: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111',
    marginBottom: 4,
  },
  description: {
    fontSize: 13,
    color: '#374151',
    lineHeight: 18,
  },
  time: {
    fontSize: 11,
    color: '#9CA3AF',
    marginTop: 6,
  },
});
