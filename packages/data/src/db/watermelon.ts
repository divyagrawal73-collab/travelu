import { schema } from './schema';
import type { OfflineDB, TripRecord, DayRecord, ExpenseRecord, PlaceRecord, TrailRecord, PermitRecord, ChatMessageRecord } from './index';
import { SEED_TRAILS } from '../seeds/trails';
import { SEED_PLACES } from '../seeds/places';
import { SEED_PERMITS } from '../seeds/permits';

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

function getStore<T>(key: string): T[] {
  try {
    if (typeof localStorage !== 'undefined') {
      const data = localStorage.getItem(`travelu_${key}`);
      return data ? JSON.parse(data) : [];
    }
  } catch {}
  return [];
}

function setStore<T>(key: string, data: T[]): void {
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(`travelu_${key}`, JSON.stringify(data));
    }
  } catch {}
}

export class WatermelonDB implements OfflineDB {
  private initialized = false;

  async initialize(): Promise<void> {
    if (this.initialized) return;

    // Seed data if empty
    if (getStore('trails').length === 0) {
      setStore('trails', SEED_TRAILS.map(t => ({
        id: t.id,
        name: t.name,
        region: t.region,
        difficulty: t.difficulty,
        duration_days: t.durationDays,
        max_altitude: t.maxAltitude,
        distance_km: t.distanceKm,
        permits: JSON.stringify(t.permits),
        best_season: t.bestSeason,
        route_geojson: '',
        description: t.description || '',
        highlights: JSON.stringify(t.highlights || []),
      })));
    }

    if (getStore('places').length === 0) {
      setStore('places', SEED_PLACES);
    }

    if (getStore('permits').length === 0) {
      setStore('permits', SEED_PERMITS);
    }

    this.initialized = true;
    console.log('[WatermelonDB] Initialized with seed data');
  }

  // Trips
  async getTrips(): Promise<TripRecord[]> {
    return getStore('trips');
  }

  async getTrip(id: string): Promise<TripRecord | null> {
    const trips = getStore('trips');
    return trips.find(t => t.id === id) || null;
  }

  async createTrip(trip: Omit<TripRecord, 'id' | 'created_at' | 'updated_at'>): Promise<TripRecord> {
    const trips = getStore('trips');
    const newTrip: TripRecord = {
      ...trip,
      id: generateId(),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    trips.push(newTrip);
    setStore('trips', trips);
    return newTrip;
  }

  async updateTrip(id: string, updates: Partial<TripRecord>): Promise<void> {
    const trips = getStore('trips');
    const index = trips.findIndex(t => t.id === id);
    if (index >= 0) {
      trips[index] = { ...trips[index], ...updates, updated_at: new Date().toISOString() };
      setStore('trips', trips);
    }
  }

  async deleteTrip(id: string): Promise<void> {
    setStore('trips', getStore('trips').filter(t => t.id !== id));
    setStore('days', getStore('days').filter(d => d.trip_id !== id));
    setStore('expenses', getStore('expenses').filter(e => e.trip_id !== id));
  }

  // Days
  async getDays(tripId: string): Promise<DayRecord[]> {
    return getStore('days').filter(d => d.trip_id === tripId);
  }

  async createDay(day: Omit<DayRecord, 'id'>): Promise<DayRecord> {
    const days = getStore('days');
    const newDay: DayRecord = { ...day, id: generateId() };
    days.push(newDay);
    setStore('days', days);
    return newDay;
  }

  async updateDay(id: string, updates: Partial<DayRecord>): Promise<void> {
    const days = getStore('days');
    const index = days.findIndex(d => d.id === id);
    if (index >= 0) {
      days[index] = { ...days[index], ...updates };
      setStore('days', days);
    }
  }

  async deleteDay(id: string): Promise<void> {
    setStore('days', getStore('days').filter(d => d.id !== id));
  }

  // Places
  async getPlaces(): Promise<PlaceRecord[]> {
    return getStore('places');
  }

  async getPlace(id: string): Promise<PlaceRecord | null> {
    const places = getStore('places');
    return places.find(p => p.id === id) || null;
  }

  async searchPlaces(query: string): Promise<PlaceRecord[]> {
    const places = getStore('places');
    const lower = query.toLowerCase();
    return places.filter(p => p.name.toLowerCase().includes(lower) || p.type.toLowerCase().includes(lower));
  }

  // Trails
  async getTrails(): Promise<TrailRecord[]> {
    return getStore('trails');
  }

  async getTrail(id: string): Promise<TrailRecord | null> {
    const trails = getStore('trails');
    return trails.find(t => t.id === id) || null;
  }

  async getTrailsByRegion(region: string): Promise<TrailRecord[]> {
    return getStore('trails').filter(t => t.region === region);
  }

  async getTrailsByDifficulty(difficulty: string): Promise<TrailRecord[]> {
    return getStore('trails').filter(t => t.difficulty === difficulty);
  }

  // Permits
  async getPermits(): Promise<PermitRecord[]> {
    return getStore('permits');
  }

  async getPermit(id: string): Promise<PermitRecord | null> {
    const permits = getStore('permits');
    return permits.find(p => p.id === id) || null;
  }

  // Expenses
  async getExpenses(tripId: string): Promise<ExpenseRecord[]> {
    return getStore('expenses').filter(e => e.trip_id === tripId);
  }

  async addExpense(expense: Omit<ExpenseRecord, 'id'>): Promise<ExpenseRecord> {
    const expenses = getStore('expenses');
    const newExpense: ExpenseRecord = { ...expense, id: generateId() };
    expenses.push(newExpense);
    setStore('expenses', expenses);
    return newExpense;
  }

  async deleteExpense(id: string): Promise<void> {
    setStore('expenses', getStore('expenses').filter(e => e.id !== id));
  }

  async getExpenseSummary(tripId: string): Promise<Record<string, number>> {
    const expenses = await this.getExpenses(tripId);
    const summary: Record<string, number> = {};
    for (const expense of expenses) {
      summary[expense.category] = (summary[expense.category] || 0) + expense.amount;
    }
    return summary;
  }

  // Chat Messages
  async getChatMessages(sessionId: string): Promise<ChatMessageRecord[]> {
    return getStore('chat_messages').filter(m => m.session_id === sessionId);
  }

  async addChatMessage(message: Omit<ChatMessageRecord, 'id'>): Promise<ChatMessageRecord> {
    const messages = getStore('chat_messages');
    const newMessage: ChatMessageRecord = { ...message, id: generateId() };
    messages.push(newMessage);
    setStore('chat_messages', messages);
    return newMessage;
  }

  async clearChatHistory(sessionId: string): Promise<void> {
    setStore('chat_messages', getStore('chat_messages').filter(m => m.session_id !== sessionId));
  }

  // Sync (placeholder for future)
  async syncToCloud(): Promise<void> {
    console.log('[WatermelonDB] Cloud sync not implemented yet');
  }

  async syncFromCloud(): Promise<void> {
    console.log('[WatermelonDB] Cloud sync not implemented yet');
  }

  // Export/Import
  async exportData(): Promise<string> {
    const data = {
      trips: getStore('trips'),
      days: getStore('days'),
      expenses: getStore('expenses'),
      chat_messages: getStore('chat_messages'),
      exportedAt: new Date().toISOString(),
    };
    return JSON.stringify(data, null, 2);
  }

  async importData(json: string): Promise<void> {
    try {
      const data = JSON.parse(json);
      if (data.trips) setStore('trips', data.trips);
      if (data.days) setStore('days', data.days);
      if (data.expenses) setStore('expenses', data.expenses);
      if (data.chat_messages) setStore('chat_messages', data.chat_messages);
      console.log('[WatermelonDB] Data imported successfully');
    } catch (error) {
      console.error('[WatermelonDB] Import failed:', error);
    }
  }
}
