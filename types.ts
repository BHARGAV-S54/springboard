
export enum UserRole {
  ADMIN = 'Admin',
  OPERATOR = 'Operator',
  CUSTOMER = 'Customer'
}

export enum VehicleStatus {
  AVAILABLE = 'Available',
  IN_USE = 'In Use',
  MAINTENANCE = 'Maintenance',
  CRITICAL = 'Critical'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
  location?: { lat: number; lng: number };
}

export type VehicleCategory = 'Car' | 'Bike' | 'Truck';

export interface Vehicle {
  id: string;
  name: string;
  type: 'EV' | 'Gas' | 'Hybrid';
  category: VehicleCategory;
  status: VehicleStatus;
  battery: number;
  fuel?: number;
  location: string;
  coordinates?: { lat: number; lng: number };
  speed: number;
  mileage: number;
  healthScore: number;
  imageUrl?: string;
}

export interface MaintenanceAlert {
  id: string;
  vehicleId: string;
  issue: string;
  severity: 'Low' | 'Medium' | 'High';
  date: string;
}

export interface RouteSuggestion {
  id: string;
  origin: string;
  destination: string;
  eta: number;
  distance: number;
  energySavings: number;
  pathType: 'Shortest' | 'Fastest' | 'Eco';
  steps?: string[];
  pathCoordinates?: [number, number][]; // [lat, lng]
}
