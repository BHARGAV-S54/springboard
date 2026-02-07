
import React from 'react';
import { User, UserRole } from './types';

interface SidebarProps {
  role: UserRole;
  activeModule: string;
  onModuleChange: (id: string) => void;
  onLogout: () => void;
  user: User;
}

const Sidebar: React.FC<SidebarProps> = ({ role, activeModule, onModuleChange, onLogout, user }) => {
  const navItems = [
    { 
      id: 'dashboard', 
      label: 'Monitoring', 
      icon: 'fa-chart-network', 
      roles: [UserRole.ADMIN, UserRole.OPERATOR] 
    },
    { 
      id: 'explorer', 
      label: 'Network Explorer', 
      icon: 'fa-earth-asia', 
      roles: [UserRole.ADMIN, UserRole.OPERATOR, UserRole.CUSTOMER] 
    },
    { 
      id: 'fleet', 
      label: 'Fleet Assets', 
      icon: 'fa-truck-bolt', 
      roles: [UserRole.ADMIN, UserRole.OPERATOR] 
    },
    { 
      id: 'routes', 
      label: 'AI Routing', 
      icon: 'fa-route-interstate', 
      roles: [UserRole.ADMIN, UserRole.OPERATOR] 
    },
    { 
      id: 'maintenance', 
      label: 'Diagnostics', 
      icon: 'fa-microchip-ai', 
      roles: [UserRole.ADMIN, UserRole.OPERATOR] 
    },
    { 
      id: 'booking', 
      label: 'Reservation Hub', 
      icon: 'fa-calendar-circle-check', 
      roles: [UserRole.ADMIN, UserRole.CUSTOMER] 
    },
  ];

  const filteredItems = navItems.filter(item => item.roles.includes(role));

  return (
    <aside className="w-72 bg-slate-950 text-white flex flex-col shadow-2xl z-30 transition-all border-r border-white/5">
      <div className="p-8 flex items-center mb-4">
        <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center mr-4 shadow-xl shadow-indigo-500/30">
          <i className="fa-solid fa-network-wired text-white text-2xl"></i>
        </div>
        <div>
          <span className="text-xl font-black tracking-tighter block leading-none">NeuroFleetX</span>
          <span className="text-[9px] font-black uppercase tracking-[0.3em] text-indigo-500 mt-1 block">AI Core 2.5</span>
        </div>
      </div>

      <div className="flex-1 px-4 space-y-8 overflow-y-auto custom-scrollbar">
        {/* User profile block */}
        <div className="bg-white/5 rounded-3xl p-5 border border-white/5 mx-2">
          <div className="flex items-center mb-4">
            <img src={user.avatar} className="w-10 h-10 rounded-xl mr-3 bg-slate-800" alt="avatar" />
            <div className="min-w-0">
              <p className="text-xs font-black truncate">{user.name}</p>
              <div className="flex items-center mt-0.5">
                <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${role === UserRole.ADMIN ? 'bg-red-500' : 'bg-emerald-500'}`}></span>
                <p className="text-[9px] uppercase font-black tracking-widest text-slate-400">{role}</p>
              </div>
            </div>
          </div>
          <div className="pt-3 border-t border-white/5">
             <div className="flex justify-between text-[9px] font-black uppercase tracking-widest text-slate-500">
                <span>Access Level</span>
                <span className="text-indigo-400">{role === UserRole.ADMIN ? 'ROOT' : 'USER'}</span>
             </div>
          </div>
        </div>

        <nav className="space-y-1">
          <p className="px-6 text-[9px] font-black text-slate-500 uppercase tracking-[0.2em] mb-3">System Navigation</p>
          {filteredItems.map(item => (
            <button
              key={item.id}
              onClick={() => onModuleChange(item.id)}
              className={`w-full flex items-center px-6 py-4 text-xs font-bold rounded-2xl transition-all group ${
                activeModule === item.id 
                  ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-600/30' 
                  : 'text-slate-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center mr-3 transition-colors ${activeModule === item.id ? 'bg-white/20' : 'bg-slate-900 group-hover:bg-slate-800'}`}>
                <i className={`fa-solid ${item.icon} text-sm`}></i>
              </div>
              {item.label}
            </button>
          ))}
        </nav>
      </div>

      <div className="p-6">
        <div className="p-5 bg-gradient-to-br from-slate-900 to-slate-950 rounded-3xl border border-white/5 mb-6">
            <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-2">Network Status</p>
            <div className="flex items-center justify-between">
                <span className="text-xs font-bold">Latency</span>
                <span className="text-xs font-bold text-emerald-400">12ms</span>
            </div>
        </div>

        <button 
          onClick={onLogout}
          className="flex items-center justify-center w-full px-6 py-4 text-xs font-black uppercase tracking-widest text-red-400 bg-red-400/5 hover:bg-red-400/10 rounded-2xl transition-all group"
        >
          <i className="fa-solid fa-right-from-bracket mr-3 group-hover:translate-x-1 transition-transform"></i>
          Logout
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
