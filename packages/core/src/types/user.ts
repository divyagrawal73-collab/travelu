export interface UserProfile {
  id: string;
  name: string;
  email?: string;
  avatar?: string;
  nationality: string;
  languages: string[];
  createdAt: string;
}

export interface UserPreferences {
  userId: string;
  language: string;
  currency: string;
  budgetTier: BudgetTier;
  interests: Interest[];
  dietary: Dietary[];
  fitnessLevel: FitnessLevel;
  notificationsEnabled: boolean;
}

export type BudgetTier = 'budget' | 'mid' | 'luxury';
export type Interest = 'trekking' | 'culture' | 'food' | 'photography' | 'adventure' | 'spirituality' | 'nature' | 'history';
export type Dietary = 'vegetarian' | 'vegan' | 'halal' | 'gluten_free' | 'none';
export type FitnessLevel = 'beginner' | 'intermediate' | 'advanced' | 'expert';
