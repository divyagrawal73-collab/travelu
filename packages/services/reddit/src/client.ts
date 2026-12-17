import { RedditSearchResult, RedditSearchOptions } from './types';

const BASE_URL = 'https://www.reddit.com';
const USER_AGENT = 'Travelu/1.0 (Nepal Travel Companion)';

export class RedditClient {
  async search(options: RedditSearchOptions): Promise<RedditSearchResult> {
    const subreddit = options.subreddit || 'NepalTravel,nepal,trekking';
    const params = new URLSearchParams({
      q: options.query,
      limit: (options.limit || 25).toString(),
      sort: 'relevance',
      t: options.time || 'year',
      type: 'link',
    });

    const response = await fetch(
      `${BASE_URL}/r/${subreddit}/search.json?${params}`,
      { headers: { 'User-Agent': USER_AGENT } }
    );

    const data = await response.json();
    return {
      places: data.data.children.map((child: any) => child.data),
      after: data.data.after,
    };
  }

  async getPostComments(postId: string): Promise<any[]> {
    const response = await fetch(
      `${BASE_URL}/comments/${postId}.json`,
      { headers: { 'User-Agent': USER_AGENT } }
    );

    const data = await response.json();
    return data[1]?.data?.children || [];
  }
}
