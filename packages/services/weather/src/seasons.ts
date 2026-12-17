import { SeasonInfo, TrailSeason } from './types';

export const NEPAL_SEASONS: SeasonInfo[] = [
  {
    season: 'spring',
    months: 'March - May',
    temperature: '10°C - 25°C',
    rainfall: 'Moderate',
    bestFor: ['Trekking', 'Sightseeing', 'Photography'],
    description: 'Warm days, rhododendrons in bloom. Great for lower altitude treks.',
  },
  {
    season: 'summer',
    months: 'June - August',
    temperature: '20°C - 30°C',
    rainfall: 'Heavy (Monsoon)',
    bestFor: ['Cultural visits', 'Indoor activities'],
    description: 'Monsoon season. Lush green but heavy rain, leeches on trails.',
  },
  {
    season: 'autumn',
    months: 'September - November',
    temperature: '10°C - 25°C',
    rainfall: 'Low',
    bestFor: ['Trekking', 'Peak climbing', 'Photography'],
    description: 'Best season. Clear skies, stable weather. Peak trekking time.',
  },
  {
    season: 'winter',
    months: 'December - February',
    temperature: '-5°C - 15°C',
    rainfall: 'Low',
    bestFor: ['Low altitude treks', 'Cultural tours'],
    description: 'Cold but clear. High passes may be snowed in.',
  },
];

export const TRAIL_SEASONS: TrailSeason[] = [
  { trailId: 'ebc', season: 'autumn', rating: 5, description: 'Crystal clear views of Everest. Best time.' },
  { trailId: 'ebc', season: 'spring', rating: 4, description: 'Good visibility, fewer crowds than autumn.' },
  { trailId: 'ebc', season: 'winter', rating: 2, description: 'Very cold, some teahouses closed. Lukla flight risky.' },
  { trailId: 'abc', season: 'autumn', rating: 5, description: 'Perfect weather for Annapurna sanctuary.' },
  { trailId: 'abc', season: 'spring', rating: 4, description: 'Beautiful rhododendrons along the way.' },
  { trailId: 'langtang', season: 'autumn', rating: 5, description: 'Clear views of Langtang range.' },
  { trailId: 'langtang', season: 'spring', rating: 4, description: 'Warmer, good for families.' },
];

export function getSeasonForTrail(trailId: string, season: string): TrailSeason | undefined {
  return TRAIL_SEASONS.find(s => s.trailId === trailId && s.season === season);
}

export function getBestSeasonsForTrail(trailId: string): TrailSeason[] {
  return TRAIL_SEASONS.filter(s => s.trailId === trailId).sort((a, b) => b.rating - a.rating);
}
