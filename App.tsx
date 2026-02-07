
import React, { useState, useEffect } from 'react';
import { User, UserRole, Vehicle, VehicleStatus } from './types';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import DashboardModule from './modules/DashboardModule';
import FleetModule from './modules/FleetModule';
import RouteModule from './modules/RouteModule';
import MaintenanceModule from './modules/MaintenanceModule';
import BookingModule from './modules/BookingModule';
import MapExplorerModule from './modules/MapExplorerModule';
import LoginScreen from './components/LoginScreen';
import * as authService from './services/authService';
import { db } from './services/dbService';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [isInitializing, setIsInitializing] = useState(true);
  const [activeModule, setActiveModule] = useState<string>('dashboard');
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);

  useEffect(() => {
    const initApp = async () => {
      // 1. Load Vehicles
      const storedVehicles = db.getVehicles();
      setVehicles(storedVehicles);

      // 2. Auth Session
      const sessionUser = await authService.getStoredSession();
      if (sessionUser) {
        setUser(sessionUser);
        setActiveModule(sessionUser.role === UserRole.CUSTOMER ? 'explorer' : 'dashboard');
      }
      setIsInitializing(false);
    };
    initApp();
  }, []);

  const handleLogin = (u: User) => {
    setUser(u);
    setActiveModule(u.role === UserRole.CUSTOMER ? 'explorer' : 'dashboard');
  };

  const handleLogout = () => {
    authService.logout();
    setUser(null);
  };

  const handleAddVehicle = (newVehicle: Vehicle) => {
    const updated = db.addVehicle(newVehicle);
    setVehicles(updated);
  };

  const handleDeleteVehicle = (id: string) => {
    const updated = db.deleteVehicle(id);
    setVehicles(updated);
  };

  if (isInitializing) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-slate-950">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-400 font-bold text-xs uppercase tracking-[0.3em]">Decrypting Session</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      <Sidebar 
        role={user.role} 
        activeModule={activeModule} 
        onModuleChange={setActiveModule} 
        onLogout={handleLogout}
        user={user}
      />
      
      <div className="flex-1 flex flex-col min-w-0">
        <Header activeModule={activeModule} />
        
        <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 custom-scrollbar bg-slate-50/50">
          {activeModule === 'dashboard' && <DashboardModule vehicles={vehicles} />}
          {activeModule === 'explorer' && <MapExplorerModule vehicles={vehicles} />}
          {activeModule === 'fleet' && <FleetModule vehicles={vehicles} onAddVehicle={handleAddVehicle} onDeleteVehicle={handleDeleteVehicle} userRole={user.role} />}
          {activeModule === 'routes' && <RouteModule />}
          {activeModule === 'maintenance' && <MaintenanceModule vehicles={vehicles} userRole={user.role} />}
          {activeModule === 'booking' && <BookingModule vehicles={vehicles} />}
        </main>
      </div>
    </div>
  );
};

export default App;
