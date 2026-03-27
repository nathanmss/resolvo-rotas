import { Location, Stop } from '../types';

// Fallback pseudo-distance generator for V1 without real Maps API
// Creates a consistent, non-trivial distance between two strings
function pseudoDistance(str1: string, str2: string): number {
  if (!str1 || !str2) return 0;
  let sum1 = 0;
  for (let i = 0; i < str1.length; i++) sum1 += str1.charCodeAt(i);
  
  let sum2 = 0;
  for (let i = 0; i < str2.length; i++) sum2 += str2.charCodeAt(i);
  
  // Generates a consistent distance between 2.0 and 22.0 km
  return ((sum1 * sum2) % 200) / 10 + 2.0;
}

export function calculateDistance(loc1: Location | Stop, loc2: Location | Stop): number {
  // If we had coordinates, we would use Haversine here.
  // For V1, we use our deterministic pseudo-distance based on address strings.
  const addr1 = loc1.address.toLowerCase().trim();
  const addr2 = loc2.address.toLowerCase().trim();
  
  if (addr1 === addr2) return 0;
  
  return pseudoDistance(addr1, addr2);
}

export function calculateTotalDistance(sequence: (Location | Stop)[]): number {
  let total = 0;
  for (let i = 0; i < sequence.length - 1; i++) {
    total += calculateDistance(sequence[i], sequence[i + 1]);
  }
  return total;
}

// Estimates duration based on average urban speed of 30 km/h (2 mins per km)
// Plus 5 minutes service time per stop
export function estimateDuration(distanceKm: number, numStops: number): number {
  const drivingMinutes = distanceKm * 2;
  const serviceMinutes = numStops * 5;
  return Math.round(drivingMinutes + serviceMinutes);
}
