
import React, { useState } from 'react';
import { predictMaintenance } from '../services/geminiService';
import { Vehicle, UserRole } from '../types';

interface MaintenanceModuleProps {
  vehicles: Vehicle[];
  userRole: UserRole;
}

const MaintenanceModule: React.FC<MaintenanceModuleProps> = ({ vehicles, userRole }) => {
  const [analyzingId, setAnalyzingId] = useState<string | null>(null);
  const [predictions, setPredictions] = useState<Record<string, string>>({});
  const isAdmin = userRole === UserRole.ADMIN;

  const handleAnalyze = async (v: Vehicle) => {
    setAnalyzingId(v.id);
    const result = await predictMaintenance(v);
    setPredictions(prev => ({ ...prev, [v.id]: result }));
    setAnalyzingId(null);
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="px-8 py-6 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
          <div>
            <h3 className="text-lg font-bold text-slate-800">Fleet Health & AI Diagnostics</h3>
            <p className="text-xs text-slate-500 font-medium mt-1">Predictive analysis based on real-time telemetry sensor data</p>
          </div>
          {isAdmin && (
            <button className="bg-slate-900 text-white px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-indigo-600 transition-all">
              Full System Reset
            </button>
          )}
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="px-8 py-4 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Vehicle</th>
                <th className="px-8 py-4 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Mileage</th>
                <th className="px-8 py-4 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Health Score</th>
                <th className="px-8 py-4 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">AI Status</th>
                <th className="px-8 py-4 text-right text-[10px] font-black text-slate-400 uppercase tracking-widest">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {vehicles.map(v => (
                <tr key={v.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-8 py-6">
                    <div className="flex items-center">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center mr-4 ${v.healthScore > 80 ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'}`}>
                        <i className={`fa-solid ${v.type === 'EV' ? 'fa-car-on' : 'fa-truck-field'}`}></i>
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-900">{v.name}</p>
                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{v.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6 text-sm font-bold text-slate-600">
                    {v.mileage.toLocaleString()} km
                  </td>
                  <td className="px-8 py-6">
                    <div className="w-full max-w-[120px] h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full ${v.healthScore > 80 ? 'bg-emerald-500' : v.healthScore > 50 ? 'bg-amber-500' : 'bg-red-500'}`}
                        style={{ width: `${v.healthScore}%` }}
                      ></div>
                    </div>
                    <span className="text-[10px] font-bold text-slate-400 mt-1 block">{v.healthScore}% - {v.healthScore > 80 ? 'Stable' : 'Caution'}</span>
                  </td>
                  <td className="px-8 py-6 max-w-xs">
                    {predictions[v.id] ? (
                      <p className="text-xs font-medium text-slate-600 italic">"{predictions[v.id]}"</p>
                    ) : (
                      <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Analysis Pending</span>
                    )}
                  </td>
                  <td className="px-8 py-6 text-right">
                    <button 
                      onClick={() => handleAnalyze(v)}
                      disabled={analyzingId === v.id}
                      className="px-4 py-2 bg-white border border-slate-200 rounded-xl text-[10px] font-black uppercase tracking-widest text-slate-600 hover:border-indigo-600 hover:text-indigo-600 transition-all shadow-sm"
                    >
                      {analyzingId === v.id ? <i className="fa-solid fa-circle-notch fa-spin"></i> : 'AI Scan'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default MaintenanceModule;
