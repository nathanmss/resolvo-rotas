import { Location, Stop, RouteMetrics } from '../types';
import { calculateDistance, calculateTotalDistance, estimateDuration } from './metrics';

export function optimizeRouteSequence(
  origin: Location,
  destination: Location,
  stops: Stop[]
): { optimizedStops: Stop[], metrics: RouteMetrics, savings: number } {
  
  if (stops.length === 0) {
    const dist = calculateDistance(origin, destination);
    return {
      optimizedStops: [],
      metrics: { stopCount: 0, estimatedDistance: dist, estimatedDuration: estimateDuration(dist, 0) },
      savings: 0
    };
  }

  // 1. Original total distance
  const originalSequence = [origin, ...stops, destination];
  const originalDistance = calculateTotalDistance(originalSequence);

  // 2. Nearest Neighbor Heuristic
  let unvisited = [...stops];
  let current: Location | Stop = origin;
  const nnPath: Stop[] = [];

  while (unvisited.length > 0) {
    let nearestIdx = 0;
    let minDistance = Infinity;

    for (let i = 0; i < unvisited.length; i++) {
      const dist = calculateDistance(current, unvisited[i]);
      if (dist < minDistance) {
        minDistance = dist;
        nearestIdx = i;
      }
    }

    const nextStop = unvisited[nearestIdx];
    nnPath.push(nextStop);
    current = nextStop;
    unvisited.splice(nearestIdx, 1);
  }

  // 3. 2-opt Improvement
  let improvedPath = [...nnPath];
  let improved = true;
  
  while (improved) {
    improved = false;
    // We only swap intermediate stops (indices 0 to length-1 of improvedPath)
    for (let i = 0; i < improvedPath.length - 1; i++) {
      for (let k = i + 1; k < improvedPath.length; k++) {
        // Evaluate swap
        const newPath = [
          ...improvedPath.slice(0, i),
          ...improvedPath.slice(i, k + 1).reverse(),
          ...improvedPath.slice(k + 1)
        ];
        
        const currentDist = calculateTotalDistance([origin, ...improvedPath, destination]);
        const newDist = calculateTotalDistance([origin, ...newPath, destination]);
        
        if (newDist < currentDist - 0.1) { // 100m improvement threshold
          improvedPath = newPath;
          improved = true;
        }
      }
    }
  }

  // Re-assign order numbers
  const optimizedStops = improvedPath.map((stop, index) => ({
    ...stop,
    order: index + 1
  }));

  const finalSequence = [origin, ...optimizedStops, destination];
  const optimizedDistance = calculateTotalDistance(finalSequence);
  
  const savings = Math.max(0, originalDistance - optimizedDistance);

  const metrics: RouteMetrics = {
    stopCount: stops.length,
    estimatedDistance: Number(optimizedDistance.toFixed(1)),
    estimatedDuration: estimateDuration(optimizedDistance, stops.length),
    estimatedSavings: Number(savings.toFixed(1))
  };

  return { optimizedStops, metrics, savings };
}
