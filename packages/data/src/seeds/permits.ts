export const SEED_PERMITS = [
  {
    id: 'tims',
    name: 'Trekkers Information Management System',
    type: 'tims',
    cost_npr: 2000,
    required_for: ['Annapurna', 'Everest', 'Langtang', 'Manaslu'],
    where_to_get: 'Tourism Board Office, Kathmandu or Pokhara',
    validity: 'Single entry, valid for trek duration',
  },
  {
    id: 'acap',
    name: 'Annapurna Conservation Area Permit',
    type: 'national_park',
    cost_npr: 3000,
    required_for: ['Annapurna Circuit', 'Annapurna Base Camp', 'Poon Hill'],
    where_to_get: 'ACAP Office, Kathmandu or Pokhara',
    validity: 'Multiple entries, valid for permit duration',
  },
  {
    id: 'sagarmatha',
    name: 'Sagarmatha National Park Entry Permit',
    type: 'national_park',
    cost_npr: 3000,
    required_for: ['Everest Base Camp', 'Gokyo Lakes', 'Three Passes'],
    where_to_get: 'Sagarmatha National Park Office, Kathmandu',
    validity: 'Single entry, valid for trek duration',
  },
];