export { schema } from './schema';
export type {
  TripRecord, DayRecord, ActivityRecord, ExpenseRecord,
  PlaceRecord, TrailRecord, PermitRecord, ChatMessageRecord, UserPreferencesRecord
} from './schema';

export interface OfflineDB {
  initialize(): Promise<void>;
  getTrips(): Promise<TripRecord[]>;
  getTrip(id: string): Promise<TripRecord | null>;
  createTrip(trip: Omit<TripRecord, 'id' | 'created_at' | 'updated_at'>): Promise<TripRecord>;
  updateTrip(id: string, updates: Partial<TripRecord>): Promise<void>;
  deleteTrip(id: string): Promise<void>;
  getDays(tripId: string): Promise<DayRecord[]>;
  createDay(day: Omit<DayRecord, 'id'>): Promise<DayRecord>;
  updateDay(id: string, updates: Partial<DayRecord>): Promise<void>;
  deleteDay(id: string): Promise<void>;
  getPlaces(): Promise<PlaceRecord[]>;
  getPlace(id: string): Promise<PlaceRecord | null>;
  searchPlaces(query: string): Promise<PlaceRecord[]>;
  getTrails(): Promise<TrailRecord[]>;
  getTrail(id: string): Promise<TrailRecord | null>;
  getTrailsByRegion(region: string): Promise<TrailRecord[]>;
  getTrailsByDifficulty(difficulty: string): Promise<TrailRecord[]>;
  getPermits(): Promise<PermitRecord[]>;
  getPermit(id: string): Promise<PermitRecord | null>;
  getExpenses(tripId: string): Promise<ExpenseRecord[]>;
  addExpense(expense: Omit<ExpenseRecord, 'id'>): Promise<ExpenseRecord>;
  deleteExpense(id: string): Promise<void>;
  getExpenseSummary(tripId: string): Promise<Record<string, number>>;
  getChatMessages(sessionId: string): Promise<ChatMessageRecord[]>;
  addChatMessage(message: Omit<ChatMessageRecord, 'id'>): Promise<ChatMessageRecord>;
  clearChatHistory(sessionId: string): Promise<void>;
  exportData(): Promise<string>;
  importData(json: string): Promise<void>;
}
