export interface Location {
  label: string;
  address: string;
  coordinates: { lat: number; lng: number } | null;
}

export interface Stop {
  id: string;
  label: string;
  address: string;
  notes?: string;
  coordinates: { lat: number; lng: number } | null;
  order: number;
}

export type RouteStatus = 'draft' | 'optimized' | 'saved';

export interface RouteMetrics {
  stopCount: number;
  estimatedDistance: number; // in km
  estimatedDuration: number; // in minutes
  estimatedSavings?: number; // km saved after optimization
}

export interface Route {
  id: string;
  name: string;
  createdAt: string; // ISO date
  updatedAt: string; // ISO date
  origin: Location;
  destination: Location;
  stops: Stop[];
  optimizedStops: Stop[];
  status: RouteStatus;
  metrics?: RouteMetrics;
}
