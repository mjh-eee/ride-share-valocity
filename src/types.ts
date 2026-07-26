export type UserRole = 'rider' | 'driver';

export type RideStatus =
  | 'idle'
  | 'searching'
  | 'driver_assigned'
  | 'driver_arriving'
  | 'trip_in_progress'
  | 'completed'
  | 'cancelled';

export type RideTierId = 'comfort' | 'black' | 'xl' | 'electric';

export interface RideTier {
  id: RideTierId;
  name: string;
  tagline: string;
  baseFare: number;
  perKmRate: number;
  perMinRate: number;
  capacity: number;
  etaMinutes: number;
  image: string;
  vehicleTypes: string[];
  perks: string[];
  surgeMultiplier?: number;
}

export interface LocationPoint {
  address: string;
  name?: string;
  lat: number;
  lng: number;
  city?: string;
}

export interface Driver {
  id: string;
  name: string;
  phone: string;
  avatar: string;
  rating: number;
  totalTrips: number;
  acceptanceRate: number;
  isOnline: boolean;
  vehicle: {
    make: string;
    model: string;
    year: number;
    color: string;
    plate: string;
    image: string;
  };
  currentLocation: {
    lat: number;
    lng: number;
    heading?: number;
  };
}

export interface Ride {
  id: string;
  riderId: string;
  riderName: string;
  riderPhone: string;
  driver?: Driver;
  pickup: LocationPoint;
  dropoff: LocationPoint;
  tier: RideTier;
  status: RideStatus;
  fareBreakdown: {
    baseFare: number;
    distanceKm: number;
    distanceFare: number;
    durationMins: number;
    durationFare: number;
    surgeMultiplier: number;
    discount: number;
    tip: number;
    total: number;
  };
  paymentMethod: string;
  pinCode: string;
  createdAt: string;
  startedAt?: string;
  completedAt?: string;
  routePath?: Array<[number, number]>; // Array of [lat, lng]
  rating?: number;
  feedback?: string;
}

export interface SavedPaymentMethod {
  id: string;
  type: 'card' | 'wallet' | 'apple_pay' | 'cash';
  brand?: 'visa' | 'mastercard' | 'amex';
  last4?: string;
  expiry?: string;
  isDefault: boolean;
}

export interface WalletTransaction {
  id: string;
  type: 'topup' | 'ride_payment' | 'refund' | 'tip';
  amount: number;
  date: string;
  description: string;
  status: 'completed' | 'pending';
}

export interface EmergencyContact {
  id: string;
  name: string;
  relation: string;
  phone: string;
  isAutoShareEnabled: boolean;
}

export interface SavedAddress {
  id: string;
  label: string; // e.g. "Home", "Work", "Gym"
  address: string;
  lat: number;
  lng: number;
  iconName: string;
}

export interface ChatMessage {
  id: string;
  sender: 'rider' | 'driver' | 'system';
  text: string;
  timestamp: string;
}
