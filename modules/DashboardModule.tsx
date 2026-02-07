
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Vehicle, VehicleStatus } from '../types';

interface DashboardModuleProps {
  vehicles: Vehicle[];
}

const DashboardModule: React.FC<DashboardModuleProps> = ({ vehicles }) => {
  const activeTrips = vehicles.filter(v => v.status === VehicleStatus.IN_USE).length;
  const maintenanceCount = vehicles.filter(v => v.status === VehicleStatus.MAINTENANCE).length;
  
  const trafficData = [
    { time: '08:00', trips: 45 }, { time: '10:00', trips: 59 }, { time: '12:00', trips: 80 },
    { time: '14:00', trips: 81 }, { time: '16:00', trips: 96 }, { time: '18:00', trips: 115 },
    { time: '20:00', trips: 90 },
  ];

  const maintenanceData = [
    { name: 'Healthy', value: vehicles.filter(v => v.healthScore > 80).length },
    { name: 'Due', value: vehicles.filter(v => v.healthScore <= 80 && v.healthScore > 50).length },
    { name: 'Critical', value: vehicles.filter(v => v.healthScore <= 50).length },
  ];

  const COLORS = ['#10b981', '#f59e0b', '#ef4444'];

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-10">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard label="Live Fleet" value={vehicles.length.toString()} icon="fa-car-side" color="indigo" trend="System-wide" />
        <StatCard label="Active Jobs" value={activeTrips.toString()} icon="fa-network-wired" color="green" trend="Execution phase" />
        <StatCard label="System Alerts" value={maintenanceCount.toString()} icon="fa-triangle-exclamation" color="orange" trend="Requires triage" />
        <StatCard label="Uptime" value="99.9%" icon="fa-bolt-lightning" color="emerald" trend="Operations stable" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-[40px] shadow-sm p-8 border border-slate-200">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-black text-slate-800 tracking-tight">System Performance Metrics</h3>
            <span className="flex items-center text-[10px] font-black text-slate-400 uppercase tracking-widest bg-slate-50 px-3 py-1.5 rounded-full border">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mr-2 animate-pulse"></span> Real-time Stream
            </span>
          </div>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trafficData}>
                <defs>
                  <linearGradient id="colorTrips" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.15}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10, fontWeight: 'bold'}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10, fontWeight: 'bold'}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '24px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)', padding: '16px' }}
                />
                <Area type="monotone" dataKey="trips" stroke="#6366f1" strokeWidth={4} fillOpacity={1} fill="url(#colorTrips)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-[40px] shadow-sm p-8 border border-slate-200 flex flex-col">
          <h3 className="text-xl font-black text-slate-800 tracking-tight mb-2">Fleet Integrity</h3>
          <p className="text-xs text-slate-500 font-medium mb-8">Hardware health status aggregate</p>
          <div className="h-64 w-full flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={maintenanceData}
                  cx="50%"
                  cy="50%"
                  innerRadius={70}
                  outerRadius={95}
                  paddingAngle={8}
                  dataKey="value"
                  stroke="none"
                >
                  {maintenanceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-3 gap-4 mt-8 pt-8 border-t border-slate-100">
            {maintenanceData.map((d, i) => (
              <div key={d.name} className="text-center">
                <div className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">{d.name}</div>
                <div className="text-2xl font-black" style={{ color: COLORS[i] }}>{d.value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Active Jobs - Operator Privilege */}
          <div className="bg-white rounded-[40px] shadow-sm border border-slate-200 overflow-hidden">
            <div className="px-8 py-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                <h3 className="font-black text-slate-800 text-sm uppercase tracking-widest">Active Scheduled Jobs</h3>
                <span className="text-[10px] font-black text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">8 Running</span>
            </div>
            <div className="divide-y divide-slate-50">
               <JobRow name="Dynamic Reroute Sync" status="Optimizing" progress={65} />
               <JobRow name="Edge Telemetry Batch" status="Streaming" progress={92} />
               <JobRow name="Hub Recharging Scan" status="Queued" progress={0} />
            </div>
          </div>

          {/* Operational Alerts */}
          <div className="bg-white rounded-[40px] shadow-sm border border-slate-200 overflow-hidden">
            <div className="px-8 py-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                <h3 className="font-black text-slate-800 text-sm uppercase tracking-widest">System Health Triage</h3>
                <button className="text-[10px] font-black text-slate-400 uppercase tracking-widest hover:text-indigo-600 transition-colors">Acknowledge All</button>
            </div>
            <div className="divide-y divide-slate-50">
               <EventRow id="EV-402" msg="Zone B connection unstable" time="Just now" type="error" />
               <EventRow id="EV-109" msg="Unit V-104 bypass requested" time="12m ago" type="warning" />
               <EventRow id="SYS-01" msg="Backup protocol initiated" time="1h ago" type="info" />
            </div>
          </div>
      </div>
    </div>
  );
};

const JobRow: React.FC<{ name: string, status: string, progress: number }> = ({ name, status, progress }) => (
    <div className="px-8 py-5 flex items-center justify-between hover:bg-slate-50 transition-colors">
        <div className="flex-1 mr-8">
            <div className="flex justify-between mb-2">
                <p className="text-xs font-black text-slate-800">{name}</p>
                <span className="text-[9px] font-black text-slate-400 uppercase">{status}</span>
            </div>
            <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${progress}%` }}></div>
            </div>
        </div>
        <button className="text-[10px] font-black text-slate-400 hover:text-red-500 transition-colors">
            <i className="fa-solid fa-stop"></i>
        </button>
    </div>
);

const StatCard: React.FC<{ label: string, value: string, icon: string, color: string, trend: string }> = ({ label, value, icon, color, trend }) => {
  const colorMap: Record<string, string> = {
    indigo: 'bg-indigo-50 text-indigo-600 border-indigo-100',
    green: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    orange: 'bg-amber-50 text-amber-600 border-amber-100',
    emerald: 'bg-cyan-50 text-cyan-600 border-cyan-100',
  };

  return (
    <div className="bg-white rounded-[40px] p-8 shadow-sm border border-slate-200 hover:shadow-xl hover:-translate-y-1 transition-all group">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-3">{label}</p>
          <h3 className="text-4xl font-black text-slate-900 group-hover:scale-105 transition-transform origin-left">{value}</h3>
        </div>
        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center border shadow-sm ${colorMap[color]}`}>
          <i className={`fa-solid ${icon} text-2xl`}></i>
        </div>
      </div>
      <div className="mt-8 pt-6 border-t border-slate-50 flex items-center text-[10px] font-black text-slate-500 uppercase tracking-widest">
        <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mr-2"></span>
        {trend}
      </div>
    </div>
  );
};

const EventRow: React.FC<{ id: string, msg: string, time: string, type: 'error' | 'warning' | 'info' }> = ({ id, msg, time, type }) => {
    const iconMap = {
        error: 'fa-circle-exclamation text-red-500 bg-red-50 border-red-100',
        warning: 'fa-triangle-exclamation text-amber-500 bg-amber-50 border-amber-100',
        info: 'fa-circle-info text-blue-500 bg-blue-50 border-blue-100'
    };

    return (
        <div className="px-8 py-5 flex items-center justify-between hover:bg-slate-50 transition-colors">
            <div className="flex items-center">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center mr-4 border ${iconMap[type]}`}>
                    <i className={`fa-solid ${iconMap[type].split(' ')[0]}`}></i>
                </div>
                <div>
                    <p className="text-xs font-black text-slate-800">{msg}</p>
                    <p className="text-[9px] text-slate-400 font-black uppercase tracking-widest mt-0.5">Device: {id}</p>
                </div>
            </div>
            <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{time}</span>
        </div>
    );
};

export default DashboardModule;
