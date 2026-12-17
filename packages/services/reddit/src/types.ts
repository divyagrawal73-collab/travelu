export interface RedditPlace {
  id: string;
  name: string;
  description: string;
  location?: string;
  lat?: number;
  lng?: number;
  category: string;
  source: 'reddit';
  redditPostId: string;
  redditPostUrl: string;
  redditScore: number;
  redditComments: number;
  topComments: RedditComment[];
  tags: string[];
  discoveredAt: string;
}

export interface RedditComment {
  id: string;
  author: string;
  text: string;
  score: number;
}

export interface RedditSearchResult {
  places: RedditPlace[];
  after?: string;
}

export interface RedditSearchOptions {
  query: string;
  subreddit?: string;
  limit?: number;
  time?: 'day' | 'week' | 'month' | 'year' | 'all';
}
