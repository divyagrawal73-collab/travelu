import type { OfflineDB, TripRecord, DayRecord, ActivityRecord, ExpenseRecord, PlaceRecord, TrailRecord, PermitRecord, ChatMessageRecord, UserPreferencesRecord } from './index';
import { SEED_TRAILS } from '../seeds/trails';
import { SEED_PLACES } from '../seeds/places';
import { SEED_PERMITS } from '../seeds/permits';

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

function getStore<T>(key: string): T[] {
  if (typeof window !== 'undefined' && window.localStorage) {
    const data = localStorage.getItem(`travelu_${key}`);
    return data ? JSON.parse(data) : [];
  }
  return [];
}

function setStore<T>(key: string, data: T[]): void {
  if (typeof window !== 'undefined' && window.localStorage) {
    localStorage.setItem(`travelu_${key}`, JSON.stringify(data));
  }
}

export class LocalStorageDB implements OfflineDB {
  async initialize(): Promise<void> {
    const trails = getStore('trails');
    if (trails.length === 0) {
      setStore('trails', SEED_TRAILS);
    }

    const places = getStore('places');
    if (places.length === 0) {
      setStore('places', SEED_PLACES);
    }

    const permits = getStore('permits');
    if (permits.length === 0) {
      setStore('permits', SEED_PERMITS);
    }

    console.log('Database initialized with seed data');
  }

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
    const trips = getStore('trips');
    setStore('trips', trips.filter(t => t.id !== id));
  }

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

  async getPlaces(): Promise<PlaceRecord[]> {
    return getStore('places');
  }

  async getTrails(): Promise<TrailRecord[]> {
    return getStore('trails');
  }

  async getPermits(): Promise<PermitRecord[]> {
    return getStore('permits');
  }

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
}
