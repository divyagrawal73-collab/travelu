import { CURRENCY } from '../constants/nepal';

export function formatCurrency(amount: number, currency: keyof typeof CURRENCY = 'NPR'): string {
  const curr = CURRENCY[currency];
  return `${curr.symbol}${amount.toLocaleString()}`;
}

export function convertCurrency(amount: number, from: keyof typeof CURRENCY, to: keyof typeof CURRENCY): number {
  const fromRate = CURRENCY[from].rate;
  const toRate = CURRENCY[to].rate;
  return Math.round((amount / fromRate) * toRate);
}

export function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
}

export function formatDuration(hours: number): string {
  if (hours < 1) return `${Math.round(hours * 60)}min`;
  const h = Math.floor(hours);
  const m = Math.round((hours - h) * 60);
  return m > 0 ? `${h}h ${m}m` : `${h}h`;
}

export function formatAltitude(meters: number): string {
  return `${meters.toLocaleString()}m`;
}

export function formatDistance(km: number): string {
  return km < 1 ? `${Math.round(km * 1000)}m` : `${km.toFixed(1)}km`;
}
