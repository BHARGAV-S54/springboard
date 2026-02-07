
import React, { useState } from 'react';
import { User, UserRole } from '../types';
import * as authService from '../services/authService';

interface LoginScreenProps {
  onLogin: (user: User) => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
  const [isRegistering, setIsRegistering] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Login Form State
  const [loginEmail, setLoginEmail] = useState('admin@neurofleet.com');
  const [loginPassword, setLoginPassword] = useState('');

  // Register Form State
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regRole, setRegRole] = useState<UserRole>(UserRole.ADMIN);

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    setError(null);
    try {
      const { user } = await authService.login(loginEmail, loginPassword);
      onLogin(user);
    } catch (err: any) {
      setError(err.message || "Authentication failed");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    setError(null);
    try {
      const { user } = await authService.register(regEmail, regRole, regPassword, regName);
      onLogin(user);
    } catch (err: any) {
      setError(err.message || "Registration failed");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950 p-4 overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-600 rounded-full blur-[140px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-600 rounded-full blur-[140px] animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="w-full max-w-lg auth-perspective">
        {/* Navigation Tabs at Top */}
        <div className="flex justify-center mb-6 animate-fade-in">
          <div className="bg-white/5 backdrop-blur-xl p-1.5 rounded-3xl border border-white/10 flex gap-2">
            <button 
              onClick={() => { setIsRegistering(false); setError(null); }}
              className={`px-8 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${!isRegistering ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' : 'text-slate-400 hover:text-white'}`}
            >
              <i className="fa-solid fa-lock-open mr-2"></i> Sign In
            </button>
            <button 
              onClick={() => { setIsRegistering(true); setError(null); }}
              className={`px-8 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${isRegistering ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' : 'text-slate-400 hover:text-white'}`}
            >
              <i className="fa-solid fa-user-plus mr-2"></i> Register
            </button>
          </div>
        </div>

        <div className={`auth-card-inner min-h-[580px] ${isRegistering ? 'is-flipped' : ''}`}>
          
          {/* FRONT FACE: LOGIN */}
          <div className="auth-card-front bg-white rounded-[40px] shadow-2xl border border-white/20 p-8 md:p-12">
            <div className="flex items-center mb-8">
              <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center mr-4 shadow-xl shadow-indigo-600/30">
                <i className="fa-solid fa-network-wired text-white text-2xl"></i>
              </div>
              <div>
                <h1 className="text-3xl font-black text-slate-900 tracking-tighter">NeuroFleetX</h1>
                <p className="text-[10px] text-indigo-600 font-black uppercase tracking-[0.3em]">Access Portal Front</p>
              </div>
            </div>

            <h2 className="text-2xl font-bold text-slate-800 mb-2">Welcome Back</h2>
            <p className="text-slate-500 mb-8 text-sm">Secure terminal authentication requested.</p>

            {error && !isRegistering && (
              <div className="bg-red-50 border border-red-100 text-red-600 text-[10px] font-black uppercase tracking-widest p-4 rounded-2xl mb-6 flex items-center">
                <i className="fa-solid fa-circle-exclamation mr-2"></i>
                {error}
              </div>
            )}

            <form onSubmit={handleLoginSubmit} className="space-y-5">
              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Network ID</label>
                <input 
                  type="email" 
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-200 text-slate-900 outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all text-sm font-semibold"
                  required
                />
              </div>

              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Password</label>
                <input 
                  type="password" 
                  value={loginPassword}
                  placeholder="••••••••"
                  onChange={(e) => setLoginPassword(e.target.value)}
                  className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-200 text-slate-900 outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all text-sm font-semibold"
                  required
                />
              </div>

              <button 
                type="submit" 
                disabled={isProcessing}
                className="w-full py-5 rounded-2xl bg-slate-900 text-white font-black text-xs uppercase tracking-[0.2em] shadow-xl hover:bg-indigo-600 hover:shadow-indigo-600/30 transition-all flex items-center justify-center disabled:opacity-70 mt-4"
              >
                {isProcessing ? <i className="fa-solid fa-circle-notch fa-spin text-lg"></i> : 'Authorize Session'}
              </button>
            </form>
          </div>

          {/* BACK FACE: REGISTER */}
          <div className="auth-card-back bg-white rounded-[40px] shadow-2xl border border-white/20 p-8 md:p-10">
            <div className="flex items-center mb-8">
              <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center mr-4 shadow-xl shadow-indigo-600/30">
                <i className="fa-solid fa-network-wired text-white text-2xl"></i>
              </div>
              <div>
                <h1 className="text-3xl font-black text-slate-900 tracking-tighter">NeuroFleetX</h1>
                <p className="text-[10px] text-indigo-600 font-black uppercase tracking-[0.3em]">Node Registration</p>
              </div>
            </div>

            <h2 className="text-2xl font-bold text-slate-800 mb-2">Create Identity</h2>
            
            {error && isRegistering && (
              <div className="bg-red-50 border border-red-100 text-red-600 text-[10px] font-black uppercase tracking-widest p-3 rounded-xl mb-4 flex items-center">
                <i className="fa-solid fa-circle-exclamation mr-2"></i>
                {error}
              </div>
            )}

            <form onSubmit={handleRegisterSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 ml-1">Name</label>
                  <input 
                    type="text" 
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 outline-none focus:ring-2 focus:ring-indigo-500 text-xs font-bold"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 ml-1">Role</label>
                  <select 
                    value={regRole}
                    onChange={(e) => setRegRole(e.target.value as UserRole)}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 outline-none focus:ring-2 focus:ring-indigo-500 text-xs font-bold appearance-none"
                  >
                    {Object.values(UserRole).map(r => <option key={r} value={r}>{r}</option>)}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 ml-1">Network Email</label>
                <input 
                  type="email" 
                  value={regEmail}
                  onChange={(e) => setRegEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 outline-none focus:ring-2 focus:ring-indigo-500 text-xs font-bold"
                  required
                />
              </div>

              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 ml-1">Password</label>
                <input 
                  type="password" 
                  value={regPassword}
                  onChange={(e) => setRegPassword(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 outline-none focus:ring-2 focus:ring-indigo-500 text-xs font-bold"
                  required
                />
              </div>

              <div className="p-3 bg-indigo-50 rounded-xl border border-indigo-100 mt-2">
                 <p className="text-[9px] font-black text-indigo-600 uppercase tracking-widest flex items-center">
                   <i className="fa-solid fa-shield-halved mr-2"></i> Security Protocol Active
                 </p>
                 <p className="text-[8px] text-indigo-400 font-bold mt-1">Your identity will be cryptographically hashed and stored in our secure neuro-node.</p>
              </div>

              <button 
                type="submit" 
                disabled={isProcessing}
                className="w-full py-4 rounded-xl bg-indigo-600 text-white font-black text-xs uppercase tracking-[0.2em] shadow-xl hover:bg-slate-900 transition-all flex items-center justify-center disabled:opacity-70 mt-2"
              >
                {isProcessing ? <i className="fa-solid fa-circle-notch fa-spin text-lg"></i> : 'Register Profile'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginScreen;
