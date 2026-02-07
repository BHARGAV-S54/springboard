
import React from 'react';

const DocumentationModule: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-12 pb-20 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Hero Section */}
      <section className="bg-indigo-600 rounded-[40px] p-12 text-white shadow-2xl shadow-indigo-200 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
        <div className="relative z-10">
          <h1 className="text-5xl font-black tracking-tighter mb-4">System Documentation</h1>
          <p className="text-indigo-100 text-lg font-medium max-w-2xl">
            Welcome to the NeuroFleetX internal operating manual. This guide covers platform architecture, AI core integration, and fleet management protocols.
          </p>
        </div>
      </section>

      {/* Quick Links */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <DocCard title="Platform Overview" icon="fa-rocket" desc="Core architecture and high-level goals of the NeuroFleetX network." />
        <DocCard title="AI Integration" icon="fa-microchip-ai" desc="Technical details on Gemini Pro and Flash-powered intelligence." />
        <DocCard title="Operator Protocols" icon="fa-user-shield" desc="Standard operating procedures for managing assets and routes." />
      </div>

      {/* Main Content Sections */}
      <div className="space-y-16 mt-12">
        <section id="architecture">
          <h2 className="text-3xl font-black text-slate-900 mb-6 flex items-center">
            <span className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center mr-4">
              <i className="fa-solid fa-sitemap"></i>
            </span>
            Architecture & AI Core
          </h2>
          <div className="prose prose-slate max-w-none text-slate-600 space-y-4">
            <p>
              NeuroFleetX is built on a distributed cloud architecture utilizing Google's <b>Gemini 2.5 and 3.0 Series</b> models for high-concurrency decision making.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 my-8">
              <div className="bg-white p-8 rounded-3xl border border-slate-200">
                <h4 className="text-sm font-black text-slate-900 uppercase tracking-widest mb-4">Decision Engine</h4>
                <p className="text-xs leading-relaxed">
                  Utilizes <b>gemini-3-pro-preview</b> for complex reasoning, fleet-wide balancing, and multi-factor predictive analysis.
                </p>
              </div>
              <div className="bg-white p-8 rounded-3xl border border-slate-200">
                <h4 className="text-sm font-black text-slate-900 uppercase tracking-widest mb-4">Visual Intel</h4>
                <p className="text-xs leading-relaxed">
                  Uses <b>gemini-2.5-flash-image</b> for generating accurate asset representations and analyzing telemetry images.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="features">
          <h2 className="text-3xl font-black text-slate-900 mb-6 flex items-center">
            <span className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center mr-4">
              <i className="fa-solid fa-list-check"></i>
            </span>
            Core Features
          </h2>
          <div className="space-y-8">
            <FeatureDetail 
              title="Predictive Maintenance" 
              desc="Our AI analyzes real-time telemetry from every vehicle. It looks for anomalies in battery discharge rates, motor temperature, and historical mileage to predict failures before they happen."
            />
            <FeatureDetail 
              title="Dynamic AI Routing" 
              desc="Instead of static maps, we simulate thousands of possibilities per second to find routes that optimize for both battery life and time-to-destination (ETA)."
            />
            <FeatureDetail 
              title="Real-time Network Monitoring" 
              desc="The Network Explorer provides a live Leaflet-powered interface synchronized with our centralized fleet database."
            />
          </div>
        </section>

        <section id="guide">
          <h2 className="text-3xl font-black text-slate-900 mb-6 flex items-center">
            <span className="w-10 h-10 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center mr-4">
              <i className="fa-solid fa-book-open"></i>
            </span>
            User Guide
          </h2>
          <div className="bg-white rounded-3xl border border-slate-200 p-8 space-y-6">
            <div className="flex items-start">
              <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-900 font-bold mr-4 shrink-0">1</div>
              <p className="text-sm text-slate-600"><b>Authentication:</b> Use your corporate credentials or register as a customer to access tailored dashboards.</p>
            </div>
            <div className="flex items-start">
              <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-900 font-bold mr-4 shrink-0">2</div>
              <p className="text-sm text-slate-600"><b>Asset Management:</b> Admins can deploy new vehicles by uploading photos or using our AI image generation tool to maintain catalog consistency.</p>
            </div>
            <div className="flex items-start">
              <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-900 font-bold mr-4 shrink-0">3</div>
              <p className="text-sm text-slate-600"><b>System Triage:</b> Monitor the Dashboard for live alerts. High-severity alerts should be acknowledged immediately to prevent network disruption.</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

const DocCard: React.FC<{ title: string, icon: string, desc: string }> = ({ title, icon, desc }) => (
  <div className="bg-white p-8 rounded-3xl border border-slate-200 hover:border-indigo-300 transition-all group hover:shadow-xl hover:-translate-y-1">
    <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-6 transition-colors group-hover:bg-indigo-600 group-hover:text-white">
      <i className={`fa-solid ${icon} text-xl`}></i>
    </div>
    <h3 className="text-lg font-black text-slate-900 mb-2">{title}</h3>
    <p className="text-xs text-slate-500 font-medium leading-relaxed">{desc}</p>
  </div>
);

const FeatureDetail: React.FC<{ title: string, desc: string }> = ({ title, desc }) => (
  <div className="flex gap-6">
    <div className="w-1.5 rounded-full bg-slate-200 shrink-0"></div>
    <div>
      <h4 className="text-lg font-black text-slate-900 mb-2">{title}</h4>
      <p className="text-sm text-slate-500 font-medium leading-relaxed">{desc}</p>
    </div>
  </div>
);

export default DocumentationModule;
