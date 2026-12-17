export function isValidCoordinate(lat: number, lng: number): boolean {
  return lat >= -90 && lat <= 90 && lng >= -180 && lng <= 180;
}

export function isValidNepalCoordinate(lat: number, lng: number): boolean {
  return lat >= 26.35 && lat <= 30.45 && lng >= 80.05 && lng <= 88.2;
}

export function isValidAltitude(altitude: number): boolean {
  return altitude >= 0 && altitude <= 9000;
}

export function isValidDate(dateStr: string): boolean {
  const date = new Date(dateStr);
  return !isNaN(date.getTime());
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
