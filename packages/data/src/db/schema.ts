export const schema = {
  version: 1,
  tables: [
    'trips',
    'days',
    'activities',
    'expenses',
    'places',
    'trails',
    'permits',
    'chat_messages',
    'user_preferences',
  ],
};

export interface DatabaseSchema {
  trips: TripRecord;
  days: DayRecord;
  activities: ActivityRecord;
  expenses: ExpenseRecord;
  places: PlaceRecord;
  trails: TrailRecord;
  permits: PermitRecord;
  chat_messages: ChatMessageRecord;
  user_preferences: UserPreferencesRecord;
}

export interface TripRecord {
  id: string;
  user_id: string;
  name: string;
  start_date: string;
  end_date: string;
  budget_total: number;
  budget_spent: number;
  status: string;
  sync_status: string;
  created_at: string;
  updated_at: string;
}

export interface DayRecord {
  id: string;
  trip_id: string;
  date: string;
  location: string;
  altitude: number;
  accommodation: string;
  meals: string;
  notes: string;
}

export interface ActivityRecord {
  id: string;
  day_id: string;
  time: string;
  title: string;
  description: string;
  duration: string;
  cost: number;
  category: string;
  place_id?: string;
}

export interface ExpenseRecord {
  id: string;
  trip_id: string;
  category: string;
  amount: number;
  currency: string;
  description: string;
  date: string;
  receipt_photo?: string;
}

export interface PlaceRecord {
  id: string;
  name: string;
  type: string;
  latitude: number;
  longitude: number;
  altitude: number;
  description: string;
  rating: number;
  price_range: string;
  amenities: string;
}

export interface TrailRecord {
  id: string;
  name: string;
  region: string;
  difficulty: string;
  duration_days: number;
  max_altitude: number;
  distance_km: number;
  permits: string;
  best_season: string;
  route_geojson: string;
}

export interface PermitRecord {
  id: string;
  name: string;
  type: string;
  cost_npr: number;
  required_for: string;
  where_to_get: string;
  validity: string;
}

export interface ChatMessageRecord {
  id: string;
  session_id: string;
  role: string;
  content: string;
  agent: string;
  timestamp: number;
  metadata?: string;
}

export interface UserPreferencesRecord {
  id: string;
  user_id: string;
  language: string;
  currency: string;
  budget_tier: string;
  interests: string;
  dietary: string;
  fitness_level: string;
}