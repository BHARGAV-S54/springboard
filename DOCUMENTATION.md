# 📚 NeuroFleetX: Complete Documentation

**NeuroFleetX** is an enterprise-grade AI-driven urban mobility platform that combines real-time fleet management, predictive maintenance, and intelligent routing powered by Google Gemini AI.

---

## 📑 Table of Contents

1. [Quick Start](#quick-start)
2. [Project Structure](#project-structure)
3. [Architecture Overview](#architecture-overview)
4. [Core Modules](#core-modules)
5. [Role-Based Access Control](#role-based-access-control)
6. [API Integration](#api-integration)
7. [Data Models](#data-models)
8. [Service Layer](#service-layer)
9. [UI Components](#ui-components)
10. [Configuration & Deployment](#configuration--deployment)
11. [Troubleshooting](#troubleshooting)

---

## 🚀 Quick Start

### Prerequisites
- **Node.js** v20.0.0 or higher
- **npm** (Node Package Manager)
- **Google Gemini API Key** (for AI features)
- Modern browser with ES2022+ support

### Installation

```bash
# Clone or download the project
cd neurofleetx---ai-urban-mobility

# Install dependencies (use cmd if on Windows with PowerShell restrictions)
cmd /c npm install

# Start the development server
npm start
```

The application will launch at `http://localhost:3000`

### Environment Setup

Create a `.env` file in the project root:

```env
VITE_GEMINI_API_KEY=your_google_gemini_api_key_here
```

---

## 📁 Project Structure

```
neurofleetx---ai-urban-mobility/
├── components/                 # Reusable UI components
│   ├── Header.tsx             # Top navigation bar with system status
│   ├── LoginScreen.tsx        # Authentication interface
│   └── Sidebar.tsx            # Main navigation sidebar
│
├── modules/                    # Feature modules
│   ├── DashboardModule.tsx    # Fleet overview & analytics
│   ├── FleetModule.tsx        # Vehicle management (CRUD)
│   ├── RouteModule.tsx        # AI-powered route optimization
│   ├── MaintenanceModule.tsx  # Predictive maintenance analytics
│   ├── BookingModule.tsx      # Vehicle reservation system
│   ├── MapExplorerModule.tsx  # Interactive GIS interface
│   └── DocumentationModule.tsx # Help & documentation
│
├── services/                   # Business logic & API calls
│   ├── authService.ts         # JWT authentication & session management
│   ├── geminiService.ts       # Google Gemini AI integration
│   └── dbService.ts           # LocalStorage-based data persistence
│
├── App.tsx                     # Main application component
├── index.tsx                   # React entry point
├── types.ts                    # TypeScript type definitions
├── index.html                  # HTML template
├── vite.config.ts             # Vite build configuration
├── tsconfig.json              # TypeScript configuration
└── package.json               # Project dependencies & scripts
```

---

## 🏗️ Architecture Overview

```
┌─────────────────────────────────────────────────┐
│              User Interface Layer               │
│  ┌──────────┬──────────┬──────────┬──────────┐ │
│  │Dashboard │  Fleet   │  Routes  │Maintenance│ │
│  │          │ Explorer │  Admin   │Analytics │ │
│  └──────────┴──────────┴──────────┴──────────┘ │
└─────────────────────────────────────────────────┘
           ↓ State Management & Hooks ↓
┌─────────────────────────────────────────────────┐
│           Business Logic Layer                  │
│  ┌──────────┬──────────┬──────────────────────┐ │
│  │Auth Svc  │DB Svc    │ Gemini AI Service  │ │
│  └──────────┴──────────┴──────────────────────┘ │
└─────────────────────────────────────────────────┘
           ↓ API Calls & Data ↓
┌─────────────────────────────────────────────────┐
│         External Services & Storage             │
│  ┌──────────────┬──────────────────────────┐   │
│  │LocalStorage  │ Google Gemini API        │   │
│  │(Persistence) │ (AI Intelligence)        │   │
│  └──────────────┴──────────────────────────┘   │
└─────────────────────────────────────────────────┘
```

---

## 📦 Core Modules

### 1. **Dashboard Module** (`DashboardModule.tsx`)
Real-time fleet monitoring and analytics.

**Features:**
- Live vehicle status cards (Available, In-Use, Maintenance, Critical)
- Fleet statistics (total vehicles, utilization rate)
- Health score visualization with Recharts
- Quick action buttons for fleet management

**Data Flow:**
```
App (vehicles) → DashboardModule → Status Cards & Charts
```

### 2. **Fleet Module** (`FleetModule.tsx`)
Complete vehicle lifecycle management.

**Features:**
- Add new vehicles (with AI-generated images)
- Delete vehicles from fleet
- Real-time status updates
- Role-based visibility (Admin/Operator only)

**Actions:**
```typescript
handleAddVehicle(newVehicle) → dbService.addVehicle() → LocalStorage
handleDeleteVehicle(id) → dbService.deleteVehicle() → LocalStorage
```

### 3. **Route Module** (`RouteModule.tsx`)
AI-powered route optimization.

**Features:**
- Multi-criteria routing (Shortest, Fastest, Eco-friendly)
- Real coordinate-based path calculation
- ETA and distance estimation
- Energy/fuel savings calculation

**AI Integration:**
```
User Input → Gemini AI Analysis → Route Suggestion → Map Visualization
```

### 4. **Maintenance Module** (`MaintenanceModule.tsx`)
Predictive maintenance and diagnostics.

**Features:**
- Health score-based alerts
- Mileage-based predictive warnings
- Maintenance history tracking
- Severity classification (Low, Medium, High)

**Prediction Algorithm:**
```
Vehicle Telemetry (mileage, speed, health) → Gemini Analysis → Alert Generation
```

### 5. **Booking Module** (`BookingModule.tsx`)
Vehicle reservation and AI-powered matching.

**Features:**
- Browse available vehicles
- Natural language booking requests
- AI matching based on user needs
- Reservation confirmation

**User Prompt Example:**
> "I need a fast EV for a commute in Mumbai"

### 6. **Map Explorer Module** (`MapExplorerModule.tsx`)
Interactive GIS with Leaflet.js

**Features:**
- Real-time vehicle markers
- Satellite & Street view toggle
- Traffic simulation
- AI path rendering
- Geolocation support

**Map Stack:**
```
Leaflet.js → OpenStreetMap/Esri Tiles → Dark Mode Filter → Markers
```

---

## 👥 Role-Based Access Control

Three distinct user roles with granular permissions:

### **ADMIN** (`UserRole.ADMIN`)
**Default Module:** Dashboard
**Permissions:**
- ✅ Full fleet management (Add/Delete vehicles)
- ✅ System monitoring & alerts
- ✅ Maintenance triage
- ✅ Route administration
- ✅ All analytics dashboards

**API Access:** Full CRUD operations

---

### **OPERATOR** (`UserRole.OPERATOR`)
**Default Module:** Dashboard
**Permissions:**
- ✅ Fleet monitoring (read-only)
- ✅ Maintenance diagnostics
- ✅ Route management
- ✅ Analytics visibility
- ❌ Cannot add/delete vehicles
- ❌ Cannot modify admin settings

**API Access:** Read-only + limited operations

---

### **CUSTOMER** (`UserRole.CUSTOMER`)
**Default Module:** Map Explorer
**Permissions:**
- ✅ Browse vehicles on map
- ✅ Make booking requests
- ✅ AI booking assistant
- ✅ View availability
- ❌ No fleet management access
- ❌ No maintenance visibility

**API Access:** Limited to booking & exploration

---

## 🤖 API Integration

### Google Gemini AI Service (`services/geminiService.ts`)

**Capabilities:**

#### 1. Route Optimization
```typescript
async generateRoute(origin, destination, routeType)
// Returns: Route suggestions with coordinates & ETA
```

**Example:**
```
Input: { origin: "Mumbai Central", destination: "BKC", type: "Fastest" }
Output: { distance: 15.2km, eta: 28min, pathCoordinates: [[19.07, 72.87], ...] }
```

#### 2. Predictive Diagnostics
```typescript
async analyzePredictiveHealth(vehicleData)
// Returns: Maintenance alerts & severity
```

**Analyzed Parameters:**
- Mileage threshold
- Health score degradation
- Speed patterns
- Vehicle type-specific issues

#### 3. AI Booking Matcher
```typescript
async matchBookingRequest(userRequest, availableVehicles)
// Returns: Best matching vehicle with explanation
```

**Example:**
```
Input: "I need a fast EV for 2 hours"
Output: { vehicleId: "v123", reason: "Tesla Model 3 matches speed + EV requirement" }
```

#### 4. Image Generation
```typescript
async generateVehicleImage(vehicleType, category)
// Returns: Studio-lit placeholder image URL
```

**Supported Models:**
- `gemini-3-flash-preview` (Fast routing/diagnostics)
- `gemini-2.5-flash-image` (Image generation)

---

## 📊 Data Models

### User Model
```typescript
interface User {
  id: string;                    // Unique identifier
  name: string;                  // Display name
  email: string;                 // Email address
  role: UserRole;                // ADMIN | OPERATOR | CUSTOMER
  avatar: string;                // Avatar URL
  location?: {                   // Current location
    lat: number;
    lng: number;
  };
}
```

### Vehicle Model
```typescript
interface Vehicle {
  id: string;                    // Unique ID (UUID)
  name: string;                  // Vehicle name
  type: 'EV' | 'Gas' | 'Hybrid'; // Fuel type
  category: VehicleCategory;     // Car | Bike | Truck
  status: VehicleStatus;         // Available | In Use | Maintenance | Critical
  battery: number;               // 0-100%
  fuel?: number;                 // 0-100% (for Gas/Hybrid)
  location: string;              // Human-readable location
  coordinates?: {                // GPS coordinates
    lat: number;
    lng: number;
  };
  speed: number;                 // Current speed (km/h)
  mileage: number;               // Total mileage (km)
  healthScore: number;           // 0-100
  imageUrl?: string;             // Vehicle image
}
```

### Route Suggestion Model
```typescript
interface RouteSuggestion {
  id: string;                    // Route ID
  origin: string;                // Starting location
  destination: string;           // End location
  eta: number;                   // Estimated time (minutes)
  distance: number;              // Distance (km)
  energySavings: number;         // Energy saved (%)
  pathType: 'Shortest' | 'Fastest' | 'Eco';
  steps?: string[];              // Turn-by-turn directions
  pathCoordinates?: [number, number][]; // [lat, lng] array
}
```

### Maintenance Alert Model
```typescript
interface MaintenanceAlert {
  id: string;                    // Alert ID
  vehicleId: string;             // Associated vehicle
  issue: string;                 // Description
  severity: 'Low' | 'Medium' | 'High';
  date: string;                  // ISO 8601 timestamp
}
```

---

## 🔧 Service Layer

### Authentication Service (`services/authService.ts`)

**Key Functions:**

```typescript
// Login with credentials
login(email: string, password: string, role: UserRole): Promise<User>

// Get stored session
getStoredSession(): Promise<User | null>

// Logout and clear session
logout(): void

// Generate JWT token
generateToken(user: User): string

// Verify token
verifyToken(token: string): Promise<User>
```

**Session Storage:**
- Uses JWT with `jose` library
- Stored in browser's `localStorage`
- Auto-inferred role from credentials

### Database Service (`services/dbService.ts`)

**Key Functions:**

```typescript
// Get all vehicles
getVehicles(): Vehicle[]

// Add new vehicle
addVehicle(vehicle: Vehicle): Vehicle[]

// Delete vehicle
deleteVehicle(id: string): Vehicle[]

// Update vehicle
updateVehicle(id: string, updates: Partial<Vehicle>): Vehicle[]
```

**Storage Engine:**
- LocalStorage-based persistence
- JSON serialization
- No backend required

### Gemini Service (`services/geminiService.ts`)

**Key Functions:**

```typescript
// Route optimization
generateRoute(origin, destination, type): Promise<RouteSuggestion>

// Health analysis
analyzePredictiveHealth(vehicle): Promise<MaintenanceAlert[]>

// Booking AI
matchVehicleToRequest(request, vehicles): Promise<Vehicle>

// Image generation
generateVehicleImage(type, category): Promise<string>
```

**Error Handling:**
- API key validation
- Rate limit handling
- Fallback responses

---

## 🎨 UI Components

### Header Component (`components/Header.tsx`)

**Purpose:** Top navigation bar with system status

**Props:**
```typescript
interface HeaderProps {
  activeModule: string;  // Current module name
}
```

**Features:**
- Dynamic title based on active module
- System online status indicator
- Notification bell button
- Settings gear button
- Responsive design for mobile

### Sidebar Component (`components/Sidebar.tsx`)

**Purpose:** Main navigation with role-based menu

**Props:**
```typescript
interface SidebarProps {
  role: UserRole;
  activeModule: string;
  onModuleChange: (module: string) => void;
  onLogout: () => void;
  user: User;
}
```

**Features:**
- Role-based module visibility
- Active state highlighting
- User profile display
- Logout button
- Collapsible on mobile

**Module Visibility:**
| Module | Admin | Operator | Customer |
|--------|-------|----------|----------|
| Dashboard | ✅ | ✅ | ❌ |
| Fleet | ✅ | ✅ | ❌ |
| Routes | ✅ | ✅ | ❌ |
| Maintenance | ✅ | ✅ | ❌ |
| Map Explorer | ✅ | ✅ | ✅ |
| Booking | ✅ | ✅ | ✅ |

### Login Screen Component (`components/LoginScreen.tsx`)

**Purpose:** Authentication interface

**Features:**
- Email/password input
- Role selection dropdown
- Credential validation
- 3D card flip animation
- Session persistence

**Default Test Credentials:**
```
Admin:
  Email: admin@neurofleet.com
  Password: admin123
  Role: Admin

Operator:
  Email: operator@neurofleet.com
  Password: operator123
  Role: Operator

Customer:
  Email: customer@neurofleet.com
  Password: customer123
  Role: Customer
```

---

## ⚙️ Configuration & Deployment

### Environment Variables

**Development (.env):**
```env
VITE_GEMINI_API_KEY=sk-xxxxx
MODE=development
```

**Production (.env.production):**
```env
VITE_GEMINI_API_KEY=sk-xxxxx
MODE=production
VITE_API_BASE_URL=https://api.neurofleetx.com
```

### Vite Configuration (`vite.config.ts`)

```typescript
{
  server: {
    port: 3000,          // Dev server port
    host: '0.0.0.0'      // Listen on all interfaces
  },
  plugins: [react()],    // React plugin
  define: {
    'process.env.API_KEY': JSON.stringify(env.GEMINI_API_KEY)
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.')
    }
  }
}
```

### TypeScript Configuration (`tsconfig.json`)

- **Target:** ES2022
- **Module:** ESNext
- **Strict Mode:** Enabled
- **JSX:** React 17+ (automatic)
- **Module Resolution:** Bundler

### Build Commands

```bash
# Development server
npm start          # or npm run dev

# Production build
npm run build

# Preview production build
npm run preview
```

**Build Output:**
- Location: `dist/`
- Bundle size: ~45KB (optimized)
- Supports ES2022+ browsers

---

## 🔍 Troubleshooting

### Common Issues & Solutions

#### 1. **"Missing Gemini API Key"**
**Problem:** AI features not working
**Solution:**
```bash
# Add to .env
VITE_GEMINI_API_KEY=your_key_here

# Restart dev server
npm start
```

#### 2. **"Cannot find module..."**
**Problem:** Dependencies not installed
**Solution:**
```bash
# Reinstall dependencies
cmd /c npm install

# Clear npm cache
npm cache clean --force
```

#### 3. **"Page shows blank screen"**
**Problem:** React root not mounted
**Solution:**
```bash
# Check if root element exists in index.html
# Verify index.tsx is being loaded
# Check browser console for errors
```

#### 4. **"Vehicles not persisting after refresh"**
**Problem:** LocalStorage not working
**Solution:**
```typescript
// Check localStorage API availability
console.log(typeof localStorage); // Should be 'object'

// Clear corrupted data
localStorage.clear();
location.reload();
```

#### 5. **"Map not displaying"**
**Problem:** Leaflet or tile provider issue
**Solution:**
```bash
# Verify leaflet package
npm list leaflet

# Check OpenStreetMap tile availability
# Add antimeridian fix in MapExplorerModule
```

#### 6. **"Auth token expired"**
**Problem:** Session expired
**Solution:**
```bash
# Clear localStorage
localStorage.removeItem('authToken');

# Login again
```

### Development Tips

**Enable Debug Logging:**
```typescript
// In services/geminiService.ts
const DEBUG = true;
if (DEBUG) console.log('API Call:', response);
```

**Hot Module Replacement (HMR):**
- Vite automatically reloads on file changes
- Component state is preserved during updates

**TypeScript Checking:**
```bash
# Check for type errors
npx tsc --noEmit
```

---

## 📱 Browser Support

| Browser | Version | Support |
|---------|---------|---------|
| Chrome | 90+ | ✅ Fully |
| Firefox | 88+ | ✅ Fully |
| Safari | 15+ | ✅ Fully |
| Edge | 90+ | ✅ Fully |
| IE 11 | - | ❌ Not supported |

---

## 🔐 Security Considerations

1. **API Key Management**
   - Never commit API keys to version control
   - Use environment variables only
   - Rotate keys regularly

2. **Authentication**
   - JWT tokens stored in localStorage
   - Password hashing recommended for production
   - Implement CSRF protection

3. **Data Validation**
   - Validate user inputs on frontend
   - Sanitize API responses
   - Type-check with TypeScript

4. **CORS**
   - Whitelist allowed origins in production
   - Use CORS middleware on backend

---

## 📈 Performance Optimization

**Current Optimizations:**
- React 19 automatic batching
- Tailwind CSS purging (unused styles removed)
- Code splitting by module
- Lazy loading for heavy components

**Future Improvements:**
- Service Worker for offline support
- IndexedDB for larger datasets
- Virtual scrolling for large lists
- Image optimization & WebP format

---

## 🚀 Deployment Guide

### Local Deployment
```bash
npm run build
npx serve dist
```

### Docker Deployment
```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY . .
RUN npm install && npm run build
EXPOSE 3000
CMD ["npx", "serve", "dist"]
```

### Cloud Platforms

**Vercel:**
```bash
npm install -g vercel
vercel
```

**Netlify:**
```bash
npm run build
# Upload dist/ folder
```

---

## 📞 Support

For assistance:
- Check `README.md` for quick reference
- Review module documentation above
- Check browser console for error messages
- Audit network requests in DevTools

---

## 📄 License

**NeuroFleetX © 2025** - All rights reserved.

Enterprise AI-driven urban mobility platform by NeuroFleetX Team.

---

**Last Updated:** February 2026  
**Version:** 1.0.0  
**Status:** Production Ready
