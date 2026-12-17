import { z } from 'zod';

export const ActivityValidator = z.object({
  id: z.string(),
  dayId: z.string(),
  time: z.string().regex(/^\d{2}:\d{2}$/),
  title: z.string().min(1),
  description: z.string(),
  duration: z.string(),
  cost: z.number().min(0),
  category: z.enum(['trek', 'cultural', 'food', 'transport', 'accommodation', 'shopping', 'other']),
  placeId: z.string().optional(),
});

export const DayValidator = z.object({
  id: z.string(),
  tripId: z.string(),
  date: z.string(),
  location: z.string(),
  altitude: z.number().min(0).max(9000),
  activities: z.array(ActivityValidator),
  accommodation: z.string(),
  meals: z.string(),
  notes: z.string(),
});

export const TripValidator = z.object({
  id: z.string(),
  userId: z.string(),
  name: z.string().min(1),
  startDate: z.string(),
  endDate: z.string(),
  budget: z.object({
    total: z.number().min(0),
    perDay: z.number().min(0),
    currency: z.string(),
    spent: z.number().min(0),
  }),
  status: z.enum(['planning', 'active', 'completed', 'cancelled']),
  days: z.array(DayValidator),
  permits: z.array(z.object({
    id: z.string(),
    name: z.string(),
    type: z.enum(['tims', 'national_park', 'restricted_area', 'other']),
    costNpr: z.number().min(0),
    requiredFor: z.array(z.string()),
    whereToGet: z.string(),
    validity: z.string(),
  })),
  syncStatus: z.enum(['synced', 'pending', 'conflict']),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export const ItineraryRequestValidator = z.object({
  destination: z.string().min(1),
  duration: z.number().min(1).max(90),
  budget: z.number().min(0),
  interests: z.array(z.string()),
  fitnessLevel: z.enum(['beginner', 'intermediate', 'advanced', 'expert']),
  startDate: z.string().optional(),
  groupSize: z.number().min(1).max(20).optional(),
});
