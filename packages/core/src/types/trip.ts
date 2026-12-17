export interface Trip {
  id: string;
  userId: string;
  name: string;
  startDate: string;
  endDate: string;
  budget: Budget;
  status: TripStatus;
  days: Day[];
  permits: Permit[];
  syncStatus: SyncStatus;
  createdAt: string;
  updatedAt: string;
}

export type TripStatus = 'planning' | 'active' | 'completed' | 'cancelled';
export type SyncStatus = 'synced' | 'pending' | 'conflict';

export interface Day {
  id: string;
  tripId: string;
  date: string;
  location: string;
  altitude: number;
  activities: Activity[];
  accommodation: string;
  meals: string;
  notes: string;
}

export interface Activity {
  id: string;
  dayId: string;
  time: string;
  title: string;
  description: string;
  duration: string;
  cost: number;
  category: ActivityCategory;
  placeId?: string;
}

export type ActivityCategory = 'trek' | 'cultural' | 'food' | 'transport' | 'accommodation' | 'shopping' | 'other';

export interface Budget {
  total: number;
  perDay: number;
  currency: string;
  spent: number;
}

export interface Permit {
  id: string;
  name: string;
  type: PermitType;
  costNpr: number;
  requiredFor: string[];
  whereToGet: string;
  validity: string;
}

export type PermitType = 'tims' | 'national_park' | 'restricted_area' | 'other';
