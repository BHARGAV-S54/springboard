
import React, { useState, useEffect, useRef, useMemo } from 'react';
import L from 'leaflet';
import { Vehicle, VehicleStatus, RouteSuggestion } from '../types';
import { getRouteOptimizations } from '../services/geminiService';

// Note: Leaflet CSS is handled in the global index.html via unpkg if needed, 
// but for better compatibility we link it here.
const LEAFLET_CSS_URL = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";

interface MapExplorerModuleProps {
  vehicles: Vehicle[];
}

const MapExplorerModule: React.FC<MapExplorerModuleProps> = ({ vehicles }) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const leafletMap = useRef<L.Map | null>(null);
  const markersGroup = useRef<L.LayerGroup | null>(null);
  const routeGroup = useRef<L.LayerGroup | null>(null);
  
  const [origin, setOrigin] = useState('Mumbai');
  const [dest, setDest] = useState('Bangalore');
  const [isLoading, setIsLoading] = useState(false);
  const [selectedRoute, setSelectedRoute] = useState<RouteSuggestion | null>(null);
  const [mapMode, setMapMode] = useState<'streets' | 'satellite'>('streets');
  const [showTraffic, setShowTraffic] = useState(false);

  // Load CSS dynamically to ensure it's present for the module
  useEffect(() => {
    if (!document.getElementById('leaflet-css')) {
      const link = document.createElement('link');
      link.id = 'leaflet-css';
      link.rel = 'stylesheet';
      link.href = LEAFLET_CSS_URL;
      document.head.appendChild(link);
    }
  }, []);

  // Initialize Map
  useEffect(() => {
    if (mapRef.current && !leafletMap.current) {
      leafletMap.current = L.map(mapRef.current, {
        zoomControl: false,
        attributionControl: false
      }).setView([20.5937, 78.9629], 5);
      
      const streets = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png');
      const satellite = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}');

      streets.addTo(leafletMap.current);
      
      markersGroup.current = L.layerGroup().addTo(leafletMap.current);
      routeGroup.current = L.layerGroup().addTo(leafletMap.current);
      
      // @ts-ignore
      leafletMap.current._layers_base = { streets, satellite };
      
      L.control.zoom({ position: 'bottomright' }).addTo(leafletMap.current);
    }

    return () => {
      if (leafletMap.current) {
        leafletMap.current.remove();
        leafletMap.current = null;
      }
    };
  }, []);

  // Handle Map Mode Toggle
  useEffect(() => {
    if (leafletMap.current) {
      // @ts-ignore
      const layers = leafletMap.current._layers_base;
      if (layers) {
        if (mapMode === 'satellite') {
          layers.streets.remove();
          layers.satellite.addTo(leafletMap.current);
          mapRef.current?.classList.remove('streets-filter');
        } else {
          layers.satellite.remove();
          layers.streets.addTo(leafletMap.current);
          mapRef.current?.classList.add('streets-filter');
        }
      }
    }
  }, [mapMode]);

  // Update Markers
  useEffect(() => {
    if (leafletMap.current && markersGroup.current) {
      markersGroup.current.clearLayers();
      vehicles.forEach(v => {
        if (v.coordinates) {
          const statusColor = v.status === VehicleStatus.MAINTENANCE ? 'bg-amber-500' : 
                             v.status === VehicleStatus.CRITICAL ? 'bg-red-500' : 'bg-indigo-600';
          
          const iconHtml = `
            <div class="relative flex items-center justify-center w-10 h-10 bg-white rounded-2xl shadow-2xl border-2 border-indigo-600 transition-transform hover:scale-125 duration-300">
              <i class="fa-solid ${v.category === 'Bike' ? 'fa-motorcycle' : v.category === 'Truck' ? 'fa-truck' : 'fa-car-side'} text-indigo-600 text-[10px]"></i>
              <div class="absolute -top-1 -right-1 w-3.5 h-3.5 ${statusColor} rounded-full border-2 border-white"></div>
            </div>
          `;

          const customIcon = L.divIcon({
            html: iconHtml,
            className: 'bg-transparent border-0',
            iconSize: [40, 40],
            iconAnchor: [20, 20]
          });

          L.marker([v.coordinates.lat, v.coordinates.lng], { icon: customIcon })
            .bindPopup(`
              <div class="p-3 min-w-[150px]">
                <p class="font-black text-slate-900 text-sm mb-1">${v.name}</p>
                <div class="flex items-center gap-2 mb-3">
                    <span class="text-[9px] uppercase font-black px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-600 border border-indigo-100">${v.category}</span>
                    <span class="text-[9px] uppercase font-black px-2 py-0.5 rounded-md bg-slate-100 text-slate-500 border border-slate-200">${v.type}</span>
                </div>
                <div class="flex items-center justify-between text-[10px] font-bold text-slate-400">
                  <span>Battery</span>
                  <span class="text-indigo-600">${v.battery}%</span>
                </div>
                <div class="w-full h-1 bg-slate-100 rounded-full mt-1">
                    <div class="h-full bg-indigo-500 rounded-full" style="width: ${v.battery}%"></div>
                </div>
              </div>
            `)
            .addTo(markersGroup.current);
        }
      });
    }
  }, [vehicles]);

  // Draw Selected Route
  useEffect(() => {
    if (leafletMap.current && routeGroup.current && selectedRoute?.pathCoordinates) {
      routeGroup.current.clearLayers();
      const polyline = L.polyline(selectedRoute.pathCoordinates as L.LatLngExpression[], {
        color: selectedRoute.pathType === 'Eco' ? '#10b981' : '#6366f1',
        weight: 6,
        opacity: 0.8,
        lineCap: 'round',
        lineJoin: 'round',
        dashArray: '10, 15',
      }).addTo(routeGroup.current);
      
      // Animate stroke dash offset via CSS class
      // @ts-ignore
      polyline._path.classList.add('animate-route-flow');
      
      leafletMap.current.fitBounds(polyline.getBounds(), { padding: [100, 100], duration: 1 });
    }
  }, [selectedRoute]);

  const handleOptimize = async () => {
    if (!dest) return;
    setIsLoading(true);
    const results = await getRouteOptimizations(origin, dest);
    if (results.length > 0) {
      setSelectedRoute(results[0]);
    }
    setIsLoading(false);
  };

  const locateMe = () => {
    if (navigator.geolocation && leafletMap.current) {
      navigator.geolocation.getCurrentPosition((pos) => {
        const { latitude, longitude } = pos.coords;
        leafletMap.current?.setView([latitude, longitude], 13);
        L.circle([latitude, longitude], { 
          radius: 300, 
          color: '#6366f1', 
          fillColor: '#6366f1',
          fillOpacity: 0.2 
        }).addTo(leafletMap.current as L.Map);
      });
    }
  };

  const nearbyVehicles = useMemo(() => {
    return vehicles.filter(v => v.status === VehicleStatus.AVAILABLE).slice(0, 5);
  }, [vehicles]);

  return (
    <div className="h-[calc(100vh-140px)] flex flex-col lg:flex-row gap-6 animate-in fade-in duration-700">
      <style>{`
        .animate-route-flow {
          stroke-dashoffset: 1000;
          animation: route-flow 20s linear infinite;
        }
        @keyframes route-flow { to { stroke-dashoffset: 0; } }
      `}</style>
      
      {/* Sidebar Controls */}
      <div className="w-full lg:w-96 flex flex-col gap-6 h-full overflow-hidden">
        {/* Route Input */}
        <div className="bg-white rounded-[32px] p-8 shadow-sm border border-slate-200 shrink-0">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xs font-black text-slate-900 uppercase tracking-widest flex items-center">
              <i className="fa-solid fa-location-arrow text-indigo-600 mr-3"></i>
              Intelligence Hub
            </h3>
            <button onClick={locateMe} className="w-8 h-8 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 transition-all">
                <i className="fa-solid fa-crosshairs"></i>
            </button>
          </div>
          
          <div className="space-y-4">
            <div className="relative">
              <span className="absolute left-5 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-indigo-500"></span>
              <input 
                value={origin}
                onChange={e => setOrigin(e.target.value)}
                placeholder="Origin"
                className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-[13px] font-bold focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
              />
            </div>
            <div className="relative">
              <i className="fa-solid fa-location-dot text-red-500 absolute left-5 top-1/2 -translate-y-1/2"></i>
              <input 
                value={dest}
                onChange={e => setDest(e.target.value)}
                placeholder="Destination..."
                className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-[13px] font-bold focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
              />
            </div>
            <button 
              onClick={handleOptimize}
              disabled={isLoading || !dest}
              className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-indigo-700 shadow-xl shadow-indigo-600/20 disabled:opacity-50 transition-all flex items-center justify-center gap-3"
            >
              {isLoading ? <i className="fa-solid fa-circle-notch fa-spin text-sm"></i> : <i className="fa-solid fa-sparkles"></i>}
              Generate AI Route
            </button>
          </div>
        </div>

        {/* Units Nearby */}
        <div className="flex-1 bg-white rounded-[32px] p-8 shadow-sm border border-slate-200 overflow-hidden flex flex-col min-h-0">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xs font-black text-slate-900 uppercase tracking-widest">Available Nodes</h3>
            <span className="text-[9px] font-black text-emerald-600 bg-emerald-50 px-2 py-1 rounded-lg border border-emerald-100 flex items-center gap-1.5">
                <span className="w-1 h-1 rounded-full bg-emerald-500 animate-pulse"></span> Live
            </span>
          </div>
          <div className="flex-1 overflow-y-auto pr-2 space-y-4 custom-scrollbar">
            {nearbyVehicles.length > 0 ? nearbyVehicles.map(v => (
              <div 
                key={v.id} 
                onClick={() => v.coordinates && leafletMap.current?.setView([v.coordinates.lat, v.coordinates.lng], 15)}
                className="p-4 bg-slate-50 rounded-2xl border border-slate-200 hover:border-indigo-400 hover:bg-white transition-all cursor-pointer group shadow-sm hover:shadow-md"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[13px] font-black text-slate-900 group-hover:text-indigo-600 transition-colors flex items-center gap-2">
                    <i className={`fa-solid ${v.category === 'Bike' ? 'fa-motorcycle' : 'fa-car'} text-slate-400`}></i>
                    {v.name}
                  </span>
                  <span className="text-[10px] font-black text-indigo-500">{v.battery}%</span>
                </div>
                <div className="flex items-center text-[10px] text-slate-400 font-black uppercase tracking-widest">
                  <i className="fa-solid fa-location-dot mr-2 text-slate-300"></i>
                  {v.location.split(',')[0]}
                </div>
              </div>
            )) : (
              <div className="h-full flex flex-col items-center justify-center text-center p-10 opacity-40">
                 <i className="fa-solid fa-satellite-dish text-4xl mb-4"></i>
                 <p className="text-[10px] font-black uppercase tracking-[0.2em]">Searching for units...</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Map Content */}
      <div className="flex-1 bg-slate-200 rounded-[40px] shadow-2xl relative overflow-hidden border border-slate-200 group min-h-[400px]">
        <div ref={mapRef} className="absolute inset-0 z-0 streets-filter"></div>
        
        {/* UI Overlays */}
        <div className="absolute top-8 left-8 flex flex-col gap-3 z-10">
          <button 
            onClick={() => setMapMode(m => m === 'streets' ? 'satellite' : 'streets')}
            className={`px-5 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-2xl backdrop-blur-md border transition-all flex items-center gap-2.5 ${
              mapMode === 'satellite' ? 'bg-indigo-600 text-white border-indigo-400' : 'bg-white/95 text-slate-900 border-white/20'
            }`}
          >
            <i className="fa-solid fa-layer-group"></i>
            {mapMode === 'streets' ? 'Satellite Intel' : 'Tactical Street View'}
          </button>
          
          <button 
            onClick={() => setShowTraffic(!showTraffic)}
            className={`px-5 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-2xl backdrop-blur-md border transition-all flex items-center gap-2.5 ${
              showTraffic ? 'bg-red-500 text-white border-red-400' : 'bg-white/95 text-slate-900 border-white/20'
            }`}
          >
            <i className="fa-solid fa-traffic-light"></i>
            Traffic Overlay: {showTraffic ? 'Active' : 'Offline'}
          </button>
        </div>

        {/* Traffic Heatmap Simulation */}
        {showTraffic && (
          <div className="absolute inset-0 pointer-events-none z-[5] opacity-20 bg-gradient-to-br from-red-600 via-transparent to-red-600 mix-blend-multiply"></div>
        )}

        {/* Real-time Status Card */}
        <div className="absolute bottom-8 left-8 bg-slate-950/90 backdrop-blur-xl p-6 rounded-[32px] shadow-2xl border border-white/10 z-10 text-white min-w-[240px]">
          <div className="flex items-center mb-5">
            <div className="w-2 h-2 rounded-full bg-emerald-500 mr-2.5 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.8)]"></div>
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/50">NeuroGrid Sync</span>
          </div>
          <div className="grid grid-cols-2 gap-10">
            <div>
              <p className="text-[9px] font-black text-white/30 uppercase tracking-widest mb-1">Status</p>
              <p className="text-sm font-black text-emerald-400">Sync Optimal</p>
            </div>
            <div>
              <p className="text-[9px] font-black text-white/30 uppercase tracking-widest mb-1">Active Assets</p>
              <p className="text-sm font-black text-white">{vehicles.length}</p>
            </div>
          </div>
        </div>

        {/* AI Route Overlay */}
        {selectedRoute && (
          <div className="absolute top-8 right-8 w-80 bg-white/95 backdrop-blur-xl rounded-[32px] shadow-2xl border border-slate-200 overflow-hidden animate-in slide-in-from-right-10 duration-500 z-10">
            <div className="p-7 border-b border-slate-100 bg-slate-50/50 flex justify-between items-start">
              <div>
                <h4 className="text-[10px] font-black text-indigo-600 uppercase tracking-widest mb-1.5">Optimized Vector</h4>
                <p className="text-2xl font-black text-slate-900 tracking-tighter">{selectedRoute.eta} Min ETA</p>
              </div>
              <button onClick={() => setSelectedRoute(null)} className="w-8 h-8 rounded-full hover:bg-red-50 hover:text-red-500 text-slate-300 transition-all">
                <i className="fa-solid fa-xmark"></i>
              </button>
            </div>
            <div className="p-7 space-y-5">
              <div className="flex justify-between items-center">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Total Span</span>
                <span className="text-sm font-black text-slate-900">{selectedRoute.distance} KM</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Profile</span>
                <span className={`text-[11px] font-black px-3 py-1 rounded-full uppercase ${selectedRoute.pathType === 'Eco' ? 'bg-emerald-50 text-emerald-600' : 'bg-indigo-50 text-indigo-600'}`}>
                    {selectedRoute.pathType} Strategy
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Energy Yield</span>
                <span className="text-sm font-black text-emerald-600">+{selectedRoute.energySavings}% Efficient</span>
              </div>
              <div className="pt-4">
                <button className="w-full bg-slate-900 text-white py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] hover:bg-indigo-600 transition-all shadow-xl shadow-slate-900/20 active:scale-95">
                  Execute Deployment
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MapExplorerModule;
