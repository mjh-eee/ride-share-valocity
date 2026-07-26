import { LocationPoint, RideTier } from '../types';

/**
 * Calculates straight-line Haversine distance in kilometers between two coordinates
 */
export function calculateDistanceKm(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371; // Earth radius in km
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c;

  // Multiply by 1.25 to simulate real road network driving multiplier
  return Math.max(1.2, Math.round(distance * 1.25 * 10) / 10);
}

/**
 * Estimates driving duration in minutes based on urban traffic factors
 */
export function estimateDurationMinutes(distanceKm: number): number {
  // Average city speed ~ 32 km/h -> 1.875 mins per km + 3 mins buffer
  const mins = Math.round(distanceKm * 2.2 + 3);
  return Math.max(5, mins);
}

export interface FareEstimateResult {
  distanceKm: number;
  durationMins: number;
  baseFare: number;
  distanceFare: number;
  durationFare: number;
  surgeMultiplier: number;
  discountAmount: number;
  subtotal: number;
  total: number;
}

export function calculateFare(
  pickup: LocationPoint,
  dropoff: LocationPoint,
  tier: RideTier,
  promoCode?: string
): FareEstimateResult {
  const distanceKm = calculateDistanceKm(
    pickup.lat,
    pickup.lng,
    dropoff.lat,
    dropoff.lng
  );
  const durationMins = estimateDurationMinutes(distanceKm);

  const baseFare = tier.baseFare;
  const distanceFare = distanceKm * tier.perKmRate;
  const durationFare = durationMins * tier.perMinRate;

  // Default surge multiplier or tier surge
  const surgeMultiplier = tier.surgeMultiplier || 1.0;

  const rawSubtotal = (baseFare + distanceFare + durationFare) * surgeMultiplier;

  let discountAmount = 0;
  if (promoCode) {
    const code = promoCode.toUpperCase().trim();
    if (code === 'VELOCITY20') {
      discountAmount = rawSubtotal * 0.2; // 20% off
    } else if (code === 'FIRSTLUX') {
      discountAmount = Math.min(25, rawSubtotal * 0.3); // $25 max
    } else if (code === 'VIP50') {
      discountAmount = rawSubtotal * 0.5;
    }
  }

  const subtotal = Math.round(rawSubtotal * 100) / 100;
  const finalDiscount = Math.round(discountAmount * 100) / 100;
  const total = Math.max(5.0, Math.round((subtotal - finalDiscount) * 100) / 100);

  return {
    distanceKm,
    durationMins,
    baseFare,
    distanceFare: Math.round(distanceFare * 100) / 100,
    durationFare: Math.round(durationFare * 100) / 100,
    surgeMultiplier,
    discountAmount: finalDiscount,
    subtotal,
    total,
  };
}

/**
 * Generates an interpolated route path between pickup and dropoff with smooth curves
 */
export function generateRoutePoints(
  pickup: { lat: number; lng: number },
  dropoff: { lat: number; lng: number },
  steps: number = 30
): Array<[number, number]> {
  const points: Array<[number, number]> = [];

  // Perpendicular curve arc offset for aesthetic map pathing
  const midLat = (pickup.lat + dropoff.lat) / 2;
  const midLng = (pickup.lng + dropoff.lng) / 2;
  const dx = dropoff.lng - pickup.lng;
  const dy = dropoff.lat - pickup.lat;

  // Curve control offset
  const offsetLat = midLat + -dx * 0.15;
  const offsetLng = midLng + dy * 0.15;

  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    // Quadratic Bezier interpolation
    const lat =
      (1 - t) * (1 - t) * pickup.lat +
      2 * (1 - t) * t * offsetLat +
      t * t * dropoff.lat;
    const lng =
      (1 - t) * (1 - t) * pickup.lng +
      2 * (1 - t) * t * offsetLng +
      t * t * dropoff.lng;
    points.push([lat, lng]);
  }

  return points;
}
