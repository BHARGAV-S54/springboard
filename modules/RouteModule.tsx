
import React, { useState } from 'react';
import { getRouteOptimizations } from '../services/geminiService';
import { RouteSuggestion } from '../types';

const RouteModule: React.FC = () => {
  const [origin, setOrigin] = useState('Mumbai Central, Mumbai');
  const [dest, setDest] = useState('IGI Airport, Delhi');
  const [routes, setRoutes] = useState<RouteSuggestion[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedRoute, setSelectedRoute] = useState<string | null>(null);

  const handleOptimize = async () => {
    setIsLoading(true);
    const results = await getRouteOptimizations(origin, dest);
    setRoutes(results);
    if (results.length > 0) setSelectedRoute(results[0].id);
    setIsLoading(false);
  };

  return (
    <div className="h-full flex flex-col space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Route Selector Bar */}
      <div className="bg-white rounded-3xl shadow-sm p-6 border border-slate-200 flex flex-wrap gap-4 items-end">
        <div className="flex-1 min-w-[240px]">
          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 block">Starting Point</label>
          <div className="relative">
            <i className="fa-regular fa-circle text-indigo-500 absolute left-4 top-1/2 -translate-y-1/2"></i>
            <input 
              value={origin}
              onChange={e => setOrigin(e.target.value)}
              className="w-full pl-10 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-bold focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>
        </div>
        <div className="flex items-center justify-center p-3">
          <i className="fa-solid fa-arrow-right-long text-slate-300"></i>
        </div>
        <div className="flex-1 min-w-[240px]">
          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 block">Destination</label>
          <div className="relative">
            <i className="fa-solid fa-location-dot text-red-500 absolute left-4 top-1/2 -translate-y-1/2"></i>
            <input 
              value={dest}
              onChange={e => setDest(e.target.value)}
              className="w-full pl-10 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-bold focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>
        </div>
        <button 
          onClick={handleOptimize}
          disabled={isLoading}
          className="bg-indigo-600 text-white px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-indigo-700 shadow-xl shadow-indigo-600/20 disabled:opacity-50 transition-all h-[52px]"
        >
          {isLoading ? <i className="fa-solid fa-circle-notch fa-spin mr-2"></i> : <i className="fa-solid fa-wand-magic-sparkles mr-2"></i>}
          AI Optimize
        </button>
      </div>

      {/* Map and Options Layout */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-4 gap-6 min-h-[500px]">
        {/* Mock Map View */}
        <div className="lg:col-span-3 bg-slate-200 rounded-[32px] overflow-hidden relative border border-slate-300 shadow-inner group">
          <div className="absolute inset-0 bg-[url('https://api.mapbox.com/styles/v1/mapbox/light-v10/static/77.1025,28.7041,12,0/800x600?access_token=pk.xxx')] bg-cover opacity-50 transition-transform duration-1000 group-hover:scale-105"></div>
          
          {/* Animated Path Simulation */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
             <path 
               d="M 100 400 L 250 350 L 400 380 L 550 200 L 700 150" 
               fill="none" 
               stroke="#6366f1" 
               strokeWidth="6" 
               strokeLinecap="round" 
               strokeDasharray="1000"
               strokeDashoffset="1000"
               className="animate-[draw_2s_ease-out_forwards]"
             />
             <style>{`@keyframes draw { to { stroke-dashoffset: 0; } }`}</style>
          </svg>

          {/* Map Overlay Stats */}
          <div className="absolute bottom-8 left-8 bg-white/90 backdrop-blur-md p-6 rounded-3xl shadow-2xl border border-white/20">
             <div className="flex items-center mb-4">
                <div className="w-2 h-2 rounded-full bg-green-500 mr-2 animate-pulse"></div>
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Live Traffic Monitoring</span>
             </div>
             <div className="grid grid-cols-2 gap-8">
                <div>
                   <p className="text-xs font-bold text-slate-400">Total Delay</p>
                   <p className="text-xl font-black text-slate-900">+12 min</p>
                </div>
                <div>
                   <p className="text-xs font-bold text-slate-400">Avg Speed</p>
                   <p className="text-xl font-black text-slate-900">24 km/h</p>
                </div>
             </div>
          </div>
        </div>

        {/* AI Route Suggestions */}
        <div className="space-y-4">
          <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest ml-2 mb-4">Route Options</h3>
          {routes.length === 0 && !isLoading && (
            <div className="bg-white/50 border border-dashed border-slate-300 rounded-3xl p-8 text-center">
              <i className="fa-solid fa-route text-3xl text-slate-200 mb-4"></i>
              <p className="text-xs font-bold text-slate-400">Click "AI Optimize" to see best routes</p>
            </div>
          )}
          
          {routes.map(r => (
            <button 
              key={r.id}
              onClick={() => setSelectedRoute(r.id)}
              className={`w-full text-left bg-white rounded-3xl p-5 border transition-all hover:shadow-md ${
                selectedRoute === r.id ? 'border-indigo-600 ring-2 ring-indigo-100 shadow-lg' : 'border-slate-200'
              }`}
            >
              <div className="flex justify-between items-start mb-2">
                <span className={`px-2.5 py-1 rounded-lg text-[9px] font-black uppercase tracking-wider ${
                  r.pathType === 'Eco' ? 'bg-emerald-50 text-emerald-600' : 'bg-indigo-50 text-indigo-600'
                }`}>
                  {r.pathType} Path
                </span>
                <span className="text-lg font-black text-slate-900">{r.eta} min</span>
              </div>
              <p className="text-xs text-slate-500 font-medium mb-4">{r.distance} km total distance</p>
              <div className="flex items-center text-[10px] font-black text-emerald-600 uppercase tracking-widest">
                <i className="fa-solid fa-leaf mr-1.5"></i>
                {r.energySavings}% Energy Savings
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RouteModule;
