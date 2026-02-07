
import React, { useState, useRef } from 'react';
import { Vehicle, VehicleStatus, UserRole, VehicleCategory } from '../types';
import { generateVehiclePlaceholderImage } from '../services/geminiService';

interface FleetModuleProps {
  vehicles: Vehicle[];
  onAddVehicle: (v: Vehicle) => void;
  onDeleteVehicle: (id: string) => void;
  userRole: UserRole;
}

const FleetModule: React.FC<FleetModuleProps> = ({ vehicles, onAddVehicle, onDeleteVehicle, userRole }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const isAdmin = userRole === UserRole.ADMIN;

  // Form State
  const [vName, setVName] = useState('');
  const [vType, setVType] = useState<'EV' | 'Gas' | 'Hybrid'>('EV');
  const [vCategory, setVCategory] = useState<VehicleCategory>('Car');
  const [vLocation, setVLocation] = useState('');
  const [vImage, setVImage] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setVImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    let finalImageUrl = vImage;

    // If no image is provided, generate one using AI
    if (!finalImageUrl) {
      const aiImage = await generateVehiclePlaceholderImage(vName, vCategory);
      if (aiImage) {
        finalImageUrl = aiImage;
      }
    }

    const newVehicle: Vehicle = {
      id: `V-${Math.floor(Math.random() * 900) + 100}`,
      name: vName,
      type: vType,
      category: vCategory,
      status: VehicleStatus.AVAILABLE,
      battery: vType === 'EV' ? 100 : 0,
      fuel: vType === 'Gas' ? 100 : undefined,
      location: vLocation,
      speed: 0,
      mileage: 0,
      healthScore: 100,
      imageUrl: finalImageUrl || undefined
    };

    onAddVehicle(newVehicle);
    setIsProcessing(false);
    setIsModalOpen(false);
    resetForm();
  };

  const resetForm = () => {
    setVName('');
    setVLocation('');
    setVCategory('Car');
    setVImage(null);
    setVType('EV');
  };

  const getCategoryIcon = (category: VehicleCategory) => {
    switch(category) {
      case 'Bike': return 'fa-motorcycle';
      case 'Truck': return 'fa-truck';
      case 'Car':
      default: return 'fa-car-side';
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center bg-white rounded-2xl p-1 shadow-sm border border-slate-200">
           <button className="px-4 py-2 bg-indigo-600 text-white rounded-xl text-xs font-bold shadow-lg shadow-indigo-600/20">Grid View</button>
           <button className="px-4 py-2 text-slate-400 rounded-xl text-xs font-bold hover:text-indigo-600">List View</button>
        </div>
        {isAdmin && (
          <button 
            onClick={() => setIsModalOpen(true)}
            className="bg-indigo-600 text-white px-6 py-3 rounded-2xl text-sm font-bold shadow-xl shadow-indigo-600/20 hover:bg-indigo-700 flex items-center transition-all"
          >
            <i className="fa-solid fa-plus mr-2"></i> Add New Vehicle
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {vehicles.map(v => (
          <VehicleCard key={v.id} vehicle={v} isAdmin={isAdmin} onDelete={() => onDeleteVehicle(v.id)} />
        ))}
      </div>

      {/* Add Vehicle Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
          <div className="bg-white rounded-[40px] shadow-2xl w-full max-w-lg overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="p-10 max-h-[90vh] overflow-y-auto">
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-2xl font-black text-slate-900 tracking-tighter">Add Asset</h3>
                <button onClick={() => { setIsModalOpen(false); resetForm(); }} className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:text-red-500 transition-colors">
                  <i className="fa-solid fa-xmark"></i>
                </button>
              </div>

              <div className="flex flex-col items-center mb-6 py-6 bg-slate-50 rounded-3xl border border-slate-100 relative group overflow-hidden">
                {vImage ? (
                  <img src={vImage} alt="preview" className="h-40 w-full object-cover rounded-2xl mb-2" />
                ) : (
                  <div className="flex flex-col items-center">
                    <i className={`fa-solid ${getCategoryIcon(vCategory)} text-6xl text-indigo-600 transition-all duration-300`}></i>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-4">Preview Area</p>
                  </div>
                )}
                <button 
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="absolute inset-0 bg-indigo-600/90 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white font-black uppercase text-[10px] tracking-widest"
                >
                  <i className="fa-solid fa-cloud-arrow-up text-3xl mb-2"></i>
                  {vImage ? 'Change Image' : 'Upload Vehicle Photo'}
                </button>
                <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" accept="image/*" />
              </div>

              <form onSubmit={handleAdd} className="space-y-6">
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Asset Name</label>
                  <input 
                    required
                    value={vName}
                    onChange={e => setVName(e.target.value)}
                    placeholder="e.g. Model X Enterprise"
                    className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-200 text-slate-900 outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all text-sm font-semibold"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Vehicle Category</label>
                  <div className="grid grid-cols-3 gap-2">
                    {['Car', 'Bike', 'Truck'].map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setVCategory(cat as VehicleCategory)}
                        className={`px-3 py-3 rounded-2xl border text-[10px] font-black uppercase tracking-wider transition-all ${
                          vCategory === cat 
                            ? 'bg-indigo-600 border-indigo-600 text-white shadow-lg shadow-indigo-600/20' 
                            : 'bg-white border-slate-200 text-slate-500 hover:border-slate-300'
                        }`}
                      >
                        <i className={`fa-solid ${getCategoryIcon(cat as VehicleCategory)} mr-2`}></i>
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Power Source</label>
                  <div className="grid grid-cols-3 gap-2">
                    {['EV', 'Gas', 'Hybrid'].map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setVType(type as any)}
                        className={`px-3 py-3 rounded-2xl border text-[10px] font-black uppercase tracking-wider transition-all ${
                          vType === type 
                            ? 'bg-slate-900 border-slate-900 text-white shadow-lg shadow-slate-900/20' 
                            : 'bg-white border-slate-200 text-slate-500 hover:border-slate-300'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Base Location</label>
                  <input 
                    required
                    value={vLocation}
                    onChange={e => setVLocation(e.target.value)}
                    placeholder="e.g. Bangalore Hub"
                    className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-200 text-slate-900 outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all text-sm font-semibold"
                  />
                </div>

                <div className="p-4 bg-indigo-50 rounded-2xl border border-indigo-100 mb-2">
                   <p className="text-[10px] font-black text-indigo-600 uppercase tracking-widest flex items-center">
                     <i className="fa-solid fa-wand-magic-sparkles mr-2"></i>
                     AI Intelligence Active
                   </p>
                   <p className="text-[9px] text-indigo-400 font-bold mt-1">If no image is uploaded, we'll generate a custom placeholder for this asset.</p>
                </div>

                <button 
                  type="submit"
                  disabled={isProcessing}
                  className="w-full py-5 rounded-2xl bg-indigo-600 text-white font-black text-xs uppercase tracking-[0.2em] shadow-xl hover:bg-indigo-700 hover:shadow-indigo-600/30 transition-all mt-4 flex items-center justify-center disabled:opacity-70"
                >
                  {isProcessing ? (
                    <><i className="fa-solid fa-circle-notch fa-spin mr-3"></i> Processing Asset...</>
                  ) : (
                    'Confirm Asset Deployment'
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const VehicleCard: React.FC<{ vehicle: Vehicle, isAdmin: boolean, onDelete: () => void }> = ({ vehicle, isAdmin, onDelete }) => {
  const statusColors: Record<VehicleStatus, string> = {
    [VehicleStatus.AVAILABLE]: 'bg-emerald-50 text-emerald-700 border-emerald-100',
    [VehicleStatus.IN_USE]: 'bg-indigo-50 text-indigo-700 border-indigo-100',
    [VehicleStatus.MAINTENANCE]: 'bg-amber-50 text-amber-700 border-amber-100',
    [VehicleStatus.CRITICAL]: 'bg-red-50 text-red-700 border-red-100',
  };

  const isEV = vehicle.type === 'EV';

  const getCategoryIcon = (category: VehicleCategory) => {
    switch(category) {
      case 'Bike': return 'fa-motorcycle';
      case 'Truck': return 'fa-truck';
      case 'Car':
      default: return 'fa-car-side';
    }
  };

  return (
    <div className="bg-white rounded-[32px] overflow-hidden shadow-sm border border-slate-200 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col h-full">
      <div className="h-48 bg-slate-100 relative flex items-center justify-center overflow-hidden">
        {vehicle.imageUrl ? (
          <img 
            src={vehicle.imageUrl} 
            alt={vehicle.name} 
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
          />
        ) : (
          <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#6366f1_1px,transparent_1px)] [background-size:20px_20px]"></div>
        )}
        
        {!vehicle.imageUrl && (
          <div className="relative group-hover:scale-110 transition-transform duration-500">
            <i className={`fa-solid ${isEV ? 'fa-bolt-lightning text-indigo-400' : 'fa-gas-pump text-slate-400'} text-7xl opacity-20 absolute -top-4 -left-4`}></i>
            <i className={`fa-solid ${getCategoryIcon(vehicle.category)} text-7xl text-slate-800`}></i>
          </div>
        )}
        
        {/* Overlay gradient for text readability if needed */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>

        <span className={`absolute top-6 right-6 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border shadow-lg backdrop-blur-md ${statusColors[vehicle.status]}`}>
          {vehicle.status}
        </span>
      </div>
      
      <div className="p-8 flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h3 className="text-xl font-black text-slate-900 leading-none mb-2">{vehicle.name}</h3>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Device ID: {vehicle.id} | {vehicle.category}</p>
          </div>
          <div className={`flex items-center text-sm font-black ${isEV ? 'text-indigo-600' : 'text-slate-600'}`}>
            <i className={`fa-solid ${isEV ? 'fa-bolt' : 'fa-gas-pump'} mr-1.5`}></i>
            {isEV ? vehicle.battery : vehicle.fuel}%
          </div>
        </div>

        <div className="flex items-center text-xs font-bold text-slate-500 mb-8 bg-slate-50 p-3 rounded-2xl border border-slate-100">
          <i className="fa-solid fa-location-dot text-red-500 mr-2"></i>
          <span className="truncate">{vehicle.location}</span>
        </div>

        <div className="grid grid-cols-3 gap-4 border-t border-slate-100 pt-6">
          <StatMini label="Speed" val={`${vehicle.speed} km/h`} />
          <StatMini label="Mileage" val={`${(vehicle.mileage / 1000).toFixed(1)}k km`} />
          <StatMini label="Health" val={`${vehicle.healthScore}%`} color={vehicle.healthScore > 70 ? 'text-emerald-600' : 'text-amber-500'} />
        </div>
        
        <div className="mt-8 flex flex-col space-y-2">
          <button className="w-full py-4 bg-slate-900 text-white rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-indigo-600 hover:shadow-lg hover:shadow-indigo-600/30 transition-all">
            {isAdmin ? 'System Configuration' : 'Operational Tasks'}
          </button>
          
          {isAdmin && (
            <button 
              onClick={(e) => { e.stopPropagation(); onDelete(); }}
              className="w-full py-4 text-red-500 text-[10px] font-black uppercase tracking-widest hover:bg-red-50 rounded-2xl transition-all border border-transparent hover:border-red-100"
            >
              <i className="fa-solid fa-trash-can mr-2"></i> Delete Asset
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

const StatMini: React.FC<{ label: string, val: string, color?: string }> = ({ label, val, color = 'text-slate-800' }) => (
  <div className="text-center">
    <div className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">{label}</div>
    <div className={`text-sm font-black ${color}`}>{val}</div>
  </div>
);

export default FleetModule;
