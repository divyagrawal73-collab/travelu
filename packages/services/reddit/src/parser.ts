import { RedditPlace, RedditComment } from './types';

export class RedditParser {
  parseSearchResult(post: any): RedditPlace | null {
    const title = post.title || '';
    const selftext = post.selftext || '';

    if (!this.isPlaceRelated(title, selftext)) return null;

    const name = this.extractPlaceName(title);
    const location = this.extractLocation(title, selftext);
    const tags = this.extractTags(title, selftext);
    const category = this.categorizePlace(title, selftext, tags);

    return {
      id: post.id,
      name,
      description: selftext.slice(0, 500),
      location,
      category,
      source: 'reddit',
      redditPostId: post.id,
      redditPostUrl: `https://reddit.com${post.permalink}`,
      redditScore: post.score || 0,
      redditComments: post.num_comments || 0,
      topComments: [],
      tags,
      discoveredAt: new Date().toISOString(),
    };
  }

  parseComment(comment: any): RedditComment {
    return {
      id: comment.id,
      author: comment.author,
      text: comment.body,
      score: comment.score || 0,
    };
  }

  private isPlaceRelated(title: string, text: string): boolean {
    const combined = `${title} ${text}`.toLowerCase();
    const placeKeywords = [
      'place', 'visit', 'see', 'explore', 'hidden gem',
      'recommend', 'must see', 'worth', 'beautiful',
      'temple', 'village', 'lake', 'mountain', 'trek',
      'restaurant', 'cafe', 'food', 'hotel', 'stay',
    ];
    return placeKeywords.some(kw => combined.includes(kw));
  }

  private extractPlaceName(title: string): string {
    const patterns = [
      /(?:visit|see|explore|check out)\s+(.+?)(?:\s+in|\s+-\s|$)/i,
      /(?:hidden gem|recommend|must see)[:\s]+(.+?)(?:\s+in|\s+-\s|$)/i,
      /(?:beautiful|amazing|stunning)\s+(.+?)(?:\s+in|\s+-\s|$)/i,
    ];

    for (const pattern of patterns) {
      const match = title.match(pattern);
      if (match) return match[1].trim();
    }

    return title.replace(/^(?:visit|see|explore|check out|hidden gem|recommend|must see)[:\s]*/i, '').trim();
  }

  private extractLocation(title: string, text: string): string | undefined {
    const combined = `${title} ${text}`;
    const locationPatterns = [
      /(?:in|near|at|around)\s+([A-Z][a-zA-Z\s]+(?:Valley|District|Region|Area))/,
      /(?:Kathmandu|Pokhara|Lumbini|Chitwan|Bhaktapur|Patan)/i,
    ];

    for (const pattern of locationPatterns) {
      const match = combined.match(pattern);
      if (match) return match[1] || match[0];
    }
    return undefined;
  }

  private extractTags(title: string, text: string): string[] {
    const combined = `${title} ${text}`.toLowerCase();
    const tagMap: Record<string, string[]> = {
      'temple': ['temple', 'mandir', 'stupa', 'monastery'],
      'nature': ['lake', 'waterfall', 'mountain', 'hill', 'forest'],
      'adventure': ['trek', 'hike', 'climb', 'raft', 'bungee'],
      'culture': ['culture', 'tradition', 'festival', 'heritage'],
      'food': ['food', 'restaurant', 'cafe', 'eat', 'meal'],
      'accommodation': ['hotel', 'hostel', 'stay', 'lodge', 'teahouse'],
    };

    const tags: string[] = [];
    for (const [tag, keywords] of Object.entries(tagMap)) {
      if (keywords.some(kw => combined.includes(kw))) {
        tags.push(tag);
      }
    }
    return tags;
  }

  private categorizePlace(title: string, text: string, tags: string[]): string {
    if (tags.includes('temple')) return 'temple';
    if (tags.includes('nature')) return 'viewpoint';
    if (tags.includes('adventure')) return 'adventure';
    if (tags.includes('food')) return 'restaurant';
    if (tags.includes('accommodation')) return 'hotel';
    return 'cultural';
  }
}
