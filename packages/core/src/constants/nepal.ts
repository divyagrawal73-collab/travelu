export const NEPAL_REGIONS = [
  'kathmandu_valley',
  'pokhara',
  'everest_region',
  'annapurna_region',
  'langtang_region',
  'manaslu_region',
  'mustang_region',
  'makalu_region',
  'dolpo_region',
  'kanchenjunga_region',
  'rolwaling_valley',
  'far_western',
  'terai',
] as const;

export type NepalRegion = (typeof NEPAL_REGIONS)[number];

export const SEASONS = {
  spring: { months: [3, 4, 5], name: 'Spring', bestFor: ['trekking', 'flowers'] },
  summer: { months: [6, 7, 8], name: 'Monsoon', bestFor: ['lowland', 'culture'] },
  autumn: { months: [9, 10, 11], name: 'Autumn', bestFor: ['trekking', 'festival'] },
  winter: { months: [12, 1, 2], name: 'Winter', bestFor: ['lowland', 'photography'] },
} as const;

export const PERMITS = {
  TIMS: {
    name: 'Trekkers Information Management System',
    costNpr: 2000,
    requiredFor: ['Annapurna', 'Everest', 'Langtang', 'Manaslu'],
  },
  ANNAPURNA_CONSERVATION: {
    name: 'Annapurna Conservation Area Permit',
    costNpr: 3000,
    requiredFor: ['Annapurna Circuit', 'Annapurna Base Camp', 'Poon Hill'],
  },
  SAGARMATHA_NATIONAL_PARK: {
    name: 'Sagarmatha National Park Entry Permit',
    costNpr: 3000,
    requiredFor: ['Everest Base Camp', 'Gokyo Lakes', 'Three Passes'],
  },
  LANGTANG_NATIONAL_PARK: {
    name: 'Langtang National Park Entry Permit',
    costNpr: 3000,
    requiredFor: ['Langtang Valley', 'Gosaikunda', 'Helambu'],
  },
  MANASLU_RESTRICTED: {
    name: 'Manaslu Restricted Area Permit',
    costNpr: 10000,
    requiredFor: ['Manaslu Circuit'],
  },
  MUSTANG_RESTRICTED: {
    name: 'Upper Mustang Restricted Area Permit',
    costNpr: 50000,
    requiredFor: ['Upper Mustang Trek'],
  },
} as const;

export const CURRENCY = {
  NPR: { name: 'Nepalese Rupee', symbol: 'Rs', rate: 1 },
  USD: { name: 'US Dollar', symbol: '$', rate: 133.5 },
  EUR: { name: 'Euro', symbol: '€', rate: 145.2 },
  CNY: { name: 'Chinese Yuan', symbol: '¥', rate: 18.4 },
  INR: { name: 'Indian Rupee', symbol: '₹', rate: 1.6 },
} as const;

export const TREK_DIFFICULTY = {
  easy: { label: 'Easy', maxAltitude: 3000, maxDailyKm: 15, description: 'Gentle trails, suitable for beginners' },
  moderate: { label: 'Moderate', maxAltitude: 4500, maxDailyKm: 20, description: 'Some steep sections, basic fitness required' },
  hard: { label: 'Hard', maxAltitude: 5500, maxDailyKm: 25, description: 'Challenging terrain, good fitness required' },
  extreme: { label: 'Extreme', maxAltitude: 6500, maxDailyKm: 12, description: 'Technical sections, high altitude, experienced trekkers only' },
} as const;
