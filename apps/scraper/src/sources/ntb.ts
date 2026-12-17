export interface NTBData {
  scrapedAt: string;
  source: string;
  permits: Array<{
    name: string;
    type: string;
    cost: number;
    requiredFor: string[];
    whereToGet: string;
  }>;
  alerts: Array<{
    type: string;
    message: string;
    date: string;
  }>;
  stats: {
    monthlyVisitors: number;
    topDestinations: string[];
  };
}

export async function scrapeNTB(): Promise<NTBData> {
  console.log('  Fetching NTB data...');
  
  // In production, this would scrape welcomenepal.com
  // For now, return curated data
  
  return {
    scrapedAt: new Date().toISOString(),
    source: 'Nepal Tourism Board',
    permits: [
      {
        name: 'TIMS Card',
        type: 'tims',
        cost: 2000,
        requiredFor: ['All trekking regions'],
        whereToGet: 'Tourism Board Office, Kathmandu / Pokhara',
      },
      {
        name: 'Annapurna Conservation Area Permit',
        type: 'national_park',
        cost: 3000,
        requiredFor: ['Annapurna Circuit', 'ABC', 'Poon Hill', 'Mardi Himal'],
        whereToGet: 'ACAP Office, Kathmandu / Pokhara',
      },
      {
        name: 'Sagarmatha National Park Permit',
        type: 'national_park',
        cost: 3000,
        requiredFor: ['Everest Base Camp', 'Gokyo Lakes', 'Three Passes'],
        whereToGet: 'Sagarmatha National Park Office, Kathmandu',
      },
      {
        name: 'Langtang National Park Permit',
        type: 'national_park',
        cost: 3000,
        requiredFor: ['Langtang Valley', 'Gosaikunda', 'Helambu'],
        whereToGet: 'National Parks Office, Kathmandu',
      },
      {
        name: 'Manaslu Restricted Area Permit',
        type: 'restricted_area',
        cost: 10000,
        requiredFor: ['Manaslu Circuit'],
        whereToGet: 'Department of Immigration, Kathmandu',
      },
      {
        name: 'Upper Mustang Restricted Area Permit',
        type: 'restricted_area',
        cost: 50000,
        requiredFor: ['Upper Mustang Trek'],
        whereToGet: 'Department of Immigration, Kathmandu',
      },
    ],
    alerts: [
      {
        type: 'weather',
        message: 'Monsoon season (Jun-Sep) brings heavy rain to trekking regions',
        date: new Date().toISOString(),
      },
    ],
    stats: {
      monthlyVisitors: 80000,
      topDestinations: ['Kathmandu', 'Pokhara', 'Chitwan', 'Lumbini', 'Everest Region'],
    },
  };
}
