import { User, Vehicle, VehicleStatus, UserRole } from '../types';

const USERS_KEY = 'nf_db_users';
const VEHICLES_KEY = 'nf_db_vehicles';

export interface StoredUser extends User {
    password?: string; // plaintext for local dev only
}

const DEFAULT_VEHICLES: Vehicle[] = [
  { id: 'V-101', name: 'Tesla Model 3', type: 'EV', category: 'Car', status: VehicleStatus.AVAILABLE, battery: 84, location: 'Mumbai, Maharashtra', coordinates: { lat: 19.0760, lng: 72.8777 }, speed: 0, mileage: 12500, healthScore: 92, imageUrl: 'https://images.unsplash.com/photo-1536700503339-1e4b06520771?q=80&w=800&auto=format&fit=crop' } as any,
  { id: 'V-102', name: 'Ford Transit', type: 'Gas', category: 'Truck', status: VehicleStatus.IN_USE, battery: 0, fuel: 45, location: 'Delhi, NCR', coordinates: { lat: 28.6139, lng: 77.2090 }, speed: 45, mileage: 45200, healthScore: 78, imageUrl: 'https://images.unsplash.com/photo-1519003722824-194d4455a60c?q=80&w=800&auto=format&fit=crop' } as any,
  { id: 'V-103', name: 'Rivian EDV', type: 'EV', category: 'Truck', status: VehicleStatus.IN_USE, battery: 32, location: 'Bangalore, Karnataka', coordinates: { lat: 12.9716, lng: 77.5946 }, speed: 25, mileage: 8400, healthScore: 95, imageUrl: 'https://images.unsplash.com/photo-1621430485552-09476b7e3e00?q=80&w=800&auto=format&fit=crop' } as any,
  { id: 'V-104', name: 'Zero SR/F', type: 'EV', category: 'Bike', status: VehicleStatus.MAINTENANCE, battery: 12, location: 'Pune, Maharashtra', coordinates: { lat: 18.5204, lng: 73.8567 }, speed: 0, mileage: 31000, healthScore: 45, imageUrl: 'https://images.unsplash.com/photo-1558981403-c5f91cbba527?q=80&w=800&auto=format&fit=crop' } as any,
  { id: 'V-105', name: 'Ioniq 5', type: 'EV', category: 'Car', status: VehicleStatus.AVAILABLE, battery: 98, location: 'Hyderabad, Telangana', coordinates: { lat: 17.3850, lng: 78.4867 }, speed: 0, mileage: 2100, healthScore: 99, imageUrl: 'https://images.unsplash.com/photo-1662581852329-f0012d22ac3c?q=80&w=800&auto=format&fit=crop' } as any,
];

const DEFAULT_USERS: StoredUser[] = [
  {
    id: 'U-1001',
    name: 'Admin User',
    email: 'admin@neurofleet.com',
    role: UserRole.ADMIN,
    avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=admin@neurofleet.com`,
    password: 'admin123'
  },
  {
    id: 'U-1002',
    name: 'Operator User',
    email: 'operator@neurofleet.com',
    role: UserRole.OPERATOR,
    avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=operator@neurofleet.com`,
    password: 'operator123'
  },
  {
    id: 'U-1003',
    name: 'Customer User',
    email: 'customer@neurofleet.com',
    role: UserRole.CUSTOMER,
    avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=customer@neurofleet.com`,
    password: 'customer123'
  }
];

const seedDefaults = () => {
  if (!localStorage.getItem(USERS_KEY)) {
    localStorage.setItem(USERS_KEY, JSON.stringify(DEFAULT_USERS));
  }
  if (!localStorage.getItem(VEHICLES_KEY)) {
    localStorage.setItem(VEHICLES_KEY, JSON.stringify(DEFAULT_VEHICLES));
  }
};

seedDefaults();

export const db = {
  /* Users */
  getUsers: (): StoredUser[] => {
    const data = localStorage.getItem(USERS_KEY);
    return data ? JSON.parse(data) as StoredUser[] : [];
  },

  saveUser: (user: StoredUser) => {
    const users = db.getUsers();
    users.push(user);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    return user;
  },

  getUserByEmail: (email: string): StoredUser | undefined => {
    const users = db.getUsers();
    return users.find(u => u.email === email);
  },

  getUserById: (id: string): StoredUser | undefined => {
    const users = db.getUsers();
    return users.find(u => u.id === id);
  },

  updateUser: (id: string, updates: Partial<StoredUser>) => {
    const users = db.getUsers();
    const idx = users.findIndex(u => u.id === id);
    if (idx === -1) return null;
    users[idx] = { ...users[idx], ...updates };
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    return users[idx];
  },

  deleteUser: (id: string) => {
    const users = db.getUsers();
    const filtered = users.filter(u => u.id !== id);
    localStorage.setItem(USERS_KEY, JSON.stringify(filtered));
    return filtered;
  },

  /* Vehicles */
  getVehicles: (): Vehicle[] => {
    const data = localStorage.getItem(VEHICLES_KEY);
    if (!data) {
      localStorage.setItem(VEHICLES_KEY, JSON.stringify(DEFAULT_VEHICLES));
      return DEFAULT_VEHICLES;
    }
    const vehicles: Vehicle[] = JSON.parse(data);
    return vehicles.map(v => {
      // normalize coordinates if missing
      if (!(v as any).coordinates) {
        return { ...(v as any), coordinates: { lat: 21.1458, lng: 79.0882 } } as any;
      }
      return v;
    });
  },

  addVehicle: (vehicle: Vehicle) => {
    const vehicles = db.getVehicles();
    if (!(vehicle as any).coordinates) {
      (vehicle as any).coordinates = { lat: 20 + (Math.random() * 5), lng: 75 + (Math.random() * 5) };
    }
    vehicles.unshift(vehicle);
    localStorage.setItem(VEHICLES_KEY, JSON.stringify(vehicles));
    return vehicles;
  },

  deleteVehicle: (id: string) => {
    const vehicles = db.getVehicles();
    const filtered = vehicles.filter(v => v.id !== id);
    localStorage.setItem(VEHICLES_KEY, JSON.stringify(filtered));
    return filtered;
  }
};
