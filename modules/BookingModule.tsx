
import React, { useState } from 'react';
import { getAIBookingRecommendation } from '../services/geminiService';
import { Vehicle, VehicleStatus } from '../types';

interface BookingModuleProps {
  vehicles: Vehicle[];
}

const BookingModule: React.FC<BookingModuleProps> = ({ vehicles }) => {
  const [pref, setPref] = useState('');
  const [recommendation, setRecommendation] = useState<string | null>(null);
  const [isGettingRec, setIsGettingRec] = useState(false);

  const availableVehicles = vehicles.filter(v => v.status === VehicleStatus.AVAILABLE);

  const handleRecommend = async () => {
    if (!pref) return;
    setIsGettingRec(true);
    const rec = await getAIBookingRecommendation(pref, availableVehicles);
    setRecommendation(rec);
    setIsGettingRec(false);
  };

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-6xl mx-auto">
      {/* Hero Search Section */}
      <div className="bg-indigo-600 rounded-[40px] p-12 text-white relative overflow-hidden shadow-2xl shadow-indigo-600/30">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:30px_30px]"></div>
        <div className="relative z-10 text-center max-w-2xl mx-auto">
          <h2 className="text-5xl font-black tracking-tighter mb-4">The Future is Electric.</h2>
          <p className="text-indigo-100 text-lg mb-10 font-medium">NeuroFleetX uses AI to match you with the perfect vehicle for your journey and sustainable goals.</p>
          
          <div className="bg-white p-2 rounded-3xl shadow-2xl flex flex-col md:flex-row items-stretch md:items-center">
            <input 
              placeholder="Tell us what you need (e.g., 'Eco sedan for 3 people for airport trip')" 
              className="flex-1 px-8 py-5 text-slate-900 outline-none text-sm font-bold placeholder:text-slate-400"
              value={pref}
              onChange={e => setPref(e.target.value)}
            />
            <button 
              onClick={handleRecommend}
              disabled={isGettingRec}
              className="bg-slate-900 text-white px-10 py-5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-indigo-700 transition-all shadow-lg"
            >
              {isGettingRec ? <i className="fa-solid fa-circle-notch fa-spin"></i> : 'AI Match'}
            </button>
          </div>
        </div>
      </div>

      {/* AI Recommendation Result */}
      {recommendation && (
        <div className="bg-indigo-50 border-2 border-indigo-200 rounded-3xl p-8 flex items-start animate-in zoom-in-95 duration-300">
           <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center mr-6 shrink-0 shadow-lg shadow-indigo-600/20">
              <i className="fa-solid fa-wand-magic-sparkles text-white text-xl"></i>
           </div>
           <div>
              <h4 className="text-xs font-black text-indigo-600 uppercase tracking-[0.2em] mb-2">Neuro-Match Recommendation</h4>
              <p className="text-indigo-900 text-lg font-bold leading-relaxed">{recommendation}</p>
           </div>
        </div>
      )}

      {/* Fleet Catalog */}
      <div>
         <div className="flex items-center justify-between mb-8">
            <h3 className="text-2xl font-black text-slate-900">Available Fleet</h3>
            <div className="flex space-x-2">
               <span className="px-4 py-2 bg-white border border-slate-200 rounded-xl text-[10px] font-black text-slate-400 uppercase tracking-widest">Filter by type</span>
            </div>
         </div>
         
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
           {availableVehicles.map(v => (
             <div key={v.id} className="bg-white rounded-[40px] border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden group">
                <div className="h-56 bg-slate-50 flex items-center justify-center relative p-12">
                   <div className="absolute inset-0 opacity-5 bg-[url('https://picsum.photos/400/300')] bg-cover"></div>
                   <i className={`fa-solid ${v.type === 'EV' ? 'fa-car-side' : 'fa-truck-pickup'} text-8xl text-slate-800 transition-transform duration-500 group-hover:scale-110 relative z-10`}></i>
                   <div className="absolute top-6 left-6 flex space-x-2">
                      <span className="bg-white px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest shadow-sm text-slate-600">4 Seats</span>
                      <span className="bg-emerald-50 text-emerald-600 px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest shadow-sm border border-emerald-100">Low Carbon</span>
                   </div>
                </div>
                <div className="p-10">
                   <div className="flex justify-between items-center mb-6">
                      <h4 className="text-2xl font-black text-slate-900">{v.name}</h4>
                      <div className="text-right">
                         <span className="text-2xl font-black text-indigo-600">$18</span>
                         <span className="text-xs font-bold text-slate-400">/hr</span>
                      </div>
                   </div>
                   <p className="text-sm text-slate-500 font-medium mb-8 leading-relaxed">Equipped with AI self-healing sensors and optimized for urban efficiency.</p>
                   <button className="w-full py-5 bg-slate-900 text-white rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-indigo-600 transition-all shadow-xl shadow-slate-900/10">Book Reservation</button>
                </div>
             </div>
           ))}
         </div>
      </div>
    </div>
  );
};

export default BookingModule;
