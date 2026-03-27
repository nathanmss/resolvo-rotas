import { Route } from '../types';
import { v4 as uuidv4 } from 'uuid';

const STORAGE_KEY = 'resolvo_rotas_data';

// Simulate a slight network delay to make UI feel robust and test loading states
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

function getStoredData(): Route[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    console.error('Failed to parse localStorage data', e);
    return [];
  }
}

function setStoredData(routes: Route[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(routes));
}

export async function fetchRoutes(): Promise<Route[]> {
  await delay(400);
  // Sort by updatedAt descending
  return getStoredData().sort((a, b) => 
    new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
  );
}

export async function fetchRoute(id: string): Promise<Route | null> {
  await delay(200);
  const routes = getStoredData();
  return routes.find(r => r.id === id) || null;
}

export async function createRoute(route: Omit<Route, 'id' | 'createdAt' | 'updatedAt'>): Promise<Route> {
  await delay(500);
  const routes = getStoredData();
  const now = new Date().toISOString();
  
  const newRoute: Route = {
    ...route,
    id: uuidv4(),
    createdAt: now,
    updatedAt: now,
  };
  
  routes.push(newRoute);
  setStoredData(routes);
  return newRoute;
}

export async function updateRoute(id: string, updates: Partial<Route>): Promise<Route> {
  await delay(500);
  const routes = getStoredData();
  const index = routes.findIndex(r => r.id === id);
  
  if (index === -1) throw new Error('Route not found');
  
  const updatedRoute: Route = {
    ...routes[index],
    ...updates,
    id, // protect id
    updatedAt: new Date().toISOString(),
  };
  
  routes[index] = updatedRoute;
  setStoredData(routes);
  return updatedRoute;
}

export async function deleteRoute(id: string): Promise<void> {
  await delay(400);
  const routes = getStoredData();
  setStoredData(routes.filter(r => r.id !== id));
}
