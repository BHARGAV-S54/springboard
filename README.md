
# 🚀 NeuroFleetX: AI-Driven Urban Mobility Platform

NeuroFleetX is a professional-grade fleet management and mobility optimization platform. It leverages Google Gemini AI to provide real-time intelligence for urban transportation networks, focusing on efficiency, sustainability, and predictive maintenance.

---

## 🌟 Key Features

### 📡 1. Network Explorer (Leaflet GIS)
*   **Pro-Grade Mapping:** Interactive map powered by **Leaflet.js** with Satellite and Street view toggles.
*   **Live Asset Tracking:** Real-time marker synchronization for every vehicle in the fleet.
*   **AI Path Rendering:** Visualizes optimized routes directly on the map with animated flow lines.
*   **Traffic Simulation:** One-click traffic hotspot simulation to visualize urban congestion.

### 🤖 2. AI Core Intelligence (Google Gemini)
*   **Dynamic Route Optimization:** Uses `gemini-3-flash-preview` to generate the fastest, shortest, or most eco-friendly paths with real coordinate data.
*   **Predictive Diagnostics:** Analyzes telemetry (mileage, health score, speed) to predict mechanical failures.
*   **AI Booking Matcher:** Conversational matching between user needs and available vehicle capabilities.
*   **Asset Generation:** Automatically generates studio-lit vehicle placeholder images using `gemini-2.5-flash-image`.

### 🛡️ 3. Role-Based Access Control
*   **Admin:** Full fleet deployment (Add/Delete), global monitoring, and system configuration.
*   **Operator:** Fleet monitoring, diagnostics triage, and routing management.
*   **Customer:** Streamlined reservation hub and network exploration for vehicle rental.

---

## 🛠️ Technology Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend** | React 19, Tailwind CSS |
| **AI Integration** | `@google/genai` (Gemini 2.5/3.0) |
| **Mapping** | Leaflet.js (OSM & Esri Tiles) |
| **Data Viz** | Recharts |
| **Security** | `jose` (JWT handling), LocalStorage Persistence |
| **Icons** | Font Awesome 6 |

---

## 🚀 Getting Started

### Prerequisites
*   A Google Gemini API Key (configured in `process.env.API_KEY`).
*   Modern browser with Geolocation permissions enabled for "Locate Me" features.

### Installation & Run
1. Serve the project root via a local web server (e.g., Live Server or `npx serve`).
2. The system will automatically use the API key provided in the environment.

---

## 📖 Operational Manual

### For Admins
*   **Deploying Assets:** Go to "Fleet Assets". Click "Add New Vehicle". You can upload a photo or let **NeuroFleet AI** generate one.
*   **System Triage:** Check the "Monitoring" tab for critical integrity alerts.

### For Customers
*   **Finding a Ride:** Use the "Network Explorer" to see available rentals near you. Switch to "Satellite View" for better terrain context.
*   **AI Match:** In the "Reservation Hub", type a natural language request like *"I need a fast EV for a commute in Mumbai"* to get a tailored suggestion.

---

## 📝 License
This project is part of the NeuroFleetX mobility suite. **NeuroFleetX © 2025.**
