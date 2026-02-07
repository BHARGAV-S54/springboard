
import React from 'react';

interface HeaderProps {
  activeModule: string;
}

const Header: React.FC<HeaderProps> = ({ activeModule }) => {
  const titles: Record<string, string> = {
    dashboard: 'System Overview',
    explorer: 'Network Explorer',
    fleet: 'Fleet Management',
    routes: 'AI-Powered Route Optimization',
    maintenance: 'Predictive Maintenance Analytics',
    booking: 'Vehicle Booking System'
  };

  return (
    <header className="bg-white/80 backdrop-blur-md h-20 border-b border-slate-200 z-20 flex items-center justify-between px-8 sticky top-0">
      <div className="flex flex-col">
        <h2 className="text-2xl font-bold text-slate-800 leading-tight">
          {titles[activeModule] || 'Dashboard'}
        </h2>
        <p className="text-xs text-slate-500 font-medium">Real-time mobility intelligence platform</p>
      </div>
      
      <div className="flex items-center space-x-3">
        <div className="hidden sm:flex items-center bg-slate-100 rounded-full px-4 py-2 border border-slate-200 mr-2">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse mr-2"></div>
          <span className="text-[10px] font-bold text-slate-600 uppercase tracking-widest">System Online</span>
        </div>
        
        <button className="p-2.5 rounded-xl bg-white border border-slate-200 text-slate-600 hover:text-indigo-600 hover:border-indigo-200 transition-all shadow-sm">
          <i className="fa-solid fa-bell"></i>
        </button>
        <button className="p-2.5 rounded-xl bg-white border border-slate-200 text-slate-600 hover:text-indigo-600 hover:border-indigo-200 transition-all shadow-sm">
          <i className="fa-solid fa-gear"></i>
        </button>
      </div>
    </header>
  );
};

export default Header;
