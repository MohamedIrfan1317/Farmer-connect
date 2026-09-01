import React, { useState } from 'react';
import { Play, RotateCcw, UserCheck, ShieldCheck, Sparkles, ChevronRight, Check } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { translations } from '../../i18n/translations';

export const DemoBar: React.FC = () => {
  const {
    currentUser,
    allUsers,
    switchDemoUser,
    resetDemoData,
    triggerMockOrderBroadcast,
    setActiveTab,
    language
  } = useApp();

  const [expanded, setExpanded] = useState(false);
  const t = translations[language];

  return (
    <div className="bg-stone-900 text-stone-100 border-b border-stone-800 text-xs px-3 py-2 shadow-md">
      <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-2">
        
        {/* Left: SIH Demo Badge & Persona */}
        <div className="flex items-center gap-2">
          <span className="bg-emerald-500/20 text-emerald-300 font-bold px-2 py-0.5 rounded-md border border-emerald-500/40 text-[10px] uppercase tracking-wider flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-emerald-400" />
            SIH Demo Controller
          </span>

          <span className="text-stone-400 hidden sm:inline">•</span>

          <span className="text-stone-300 font-medium hidden md:inline">
            Active: <strong className="text-white">{currentUser?.name}</strong> (
            <span className="text-emerald-400 capitalize">{currentUser?.role === 'seller' ? 'Farmer' : currentUser?.buyerType}</span>)
          </span>
        </div>

        {/* Right: Quick Flows & Actor switcher */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          
          {/* Quick Actor Buttons */}
          <div className="flex items-center bg-stone-800 rounded-lg p-0.5 border border-stone-700">
            <button
              onClick={() => switchDemoUser('seller-1')}
              className={`px-2 py-1 rounded-md text-[11px] font-semibold transition flex items-center gap-1 ${
                currentUser?.id === 'seller-1' ? 'bg-emerald-600 text-white shadow-xs' : 'text-stone-300 hover:text-white'
              }`}
              title="Switch to Selvam Farmer (Seller)"
            >
              <span>🌾</span>
              <span className="hidden sm:inline">Farmer A</span>
            </button>
            <button
              onClick={() => switchDemoUser('buyer-1')}
              className={`px-2 py-1 rounded-md text-[11px] font-semibold transition flex items-center gap-1 ${
                currentUser?.id === 'buyer-1' ? 'bg-blue-600 text-white shadow-xs' : 'text-stone-300 hover:text-white'
              }`}
              title="Switch to Lakshmi (Grocery Buyer)"
            >
              <span>🛒</span>
              <span className="hidden sm:inline">Grocery</span>
            </button>
            <button
              onClick={() => switchDemoUser('buyer-2')}
              className={`px-2 py-1 rounded-md text-[11px] font-semibold transition flex items-center gap-1 ${
                currentUser?.id === 'buyer-2' ? 'bg-amber-600 text-white shadow-xs' : 'text-stone-300 hover:text-white'
              }`}
              title="Switch to Annapoorna Hotel (Bulk Buyer)"
            >
              <span>📦</span>
              <span className="hidden sm:inline">Bulk</span>
            </button>
          </div>

          {/* Reset Demo Data Button */}
          <button
            onClick={resetDemoData}
            className="p-1.5 text-stone-400 hover:text-stone-200 hover:bg-stone-800 rounded-lg border border-stone-700/60 transition"
            title="Reset All Demo Data"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>

          {/* Expand Details Toggle */}
          <button
            onClick={() => setExpanded(!expanded)}
            className="text-[10px] text-emerald-400 font-bold hover:underline ml-1"
          >
            {expanded ? 'Hide Flows ▲' : 'Flow Presets ▼'}
          </button>
        </div>
      </div>

      {/* Expanded Walkthrough Guide Drawer */}
      {expanded && (
        <div className="max-w-5xl mx-auto mt-2 pt-2 border-t border-stone-800 grid grid-cols-1 md:grid-cols-3 gap-2.5 text-stone-300 animate-in fade-in duration-150">
          {/* Flow A */}
          <div className="bg-stone-800/80 p-2.5 rounded-xl border border-stone-700">
            <p className="font-bold text-white flex items-center gap-1.5">
              <span className="w-4 h-4 rounded-full bg-blue-500 text-white flex items-center justify-center text-[10px]">A</span>
              Grocery Order Flow
            </p>
            <p className="text-[11px] text-stone-400 mt-1 leading-snug">
              1. Switch to <strong>Grocery Buyer</strong><br/>
              2. Add Paddy / Tomatoes to Cart<br/>
              3. Click <strong>PLACE ORDER</strong><br/>
              4. Switch to <strong>Farmer A</strong> to see Rapido alert & click <strong>ACCEPT</strong>
            </p>
            <button
              onClick={() => {
                switchDemoUser('buyer-1');
                setActiveTab('products');
              }}
              className="mt-2 text-[10px] font-bold bg-blue-600 hover:bg-blue-500 text-white px-2 py-1 rounded-md w-full"
            >
              Start Flow A (Grocery) →
            </button>
          </div>

          {/* Flow B */}
          <div className="bg-stone-800/80 p-2.5 rounded-xl border border-stone-700">
            <p className="font-bold text-white flex items-center gap-1.5">
              <span className="w-4 h-4 rounded-full bg-amber-500 text-white flex items-center justify-center text-[10px]">B</span>
              Bulk Deal & Privacy Flow
            </p>
            <p className="text-[11px] text-stone-400 mt-1 leading-snug">
              1. Switch to <strong>Bulk Buyer</strong><br/>
              2. Create 500 KG Paddy Request<br/>
              3. Farmers respond with quotes<br/>
              4. Buyer accepts deal → <strong>Phone revealed</strong>
            </p>
            <button
              onClick={() => {
                switchDemoUser('buyer-2');
                setActiveTab('requirements');
              }}
              className="mt-2 text-[10px] font-bold bg-amber-600 hover:bg-amber-500 text-white px-2 py-1 rounded-md w-full"
            >
              Start Flow B (Bulk) →
            </button>
          </div>

          {/* Flow C */}
          <div className="bg-stone-800/80 p-2.5 rounded-xl border border-stone-700">
            <p className="font-bold text-white flex items-center gap-1.5">
              <span className="w-4 h-4 rounded-full bg-emerald-500 text-white flex items-center justify-center text-[10px]">C</span>
              Farmer Live Dispatch Flow
            </p>
            <p className="text-[11px] text-stone-400 mt-1 leading-snug">
              1. Switch to <strong>Farmer A</strong><br/>
              2. Click &quot;Simulate Order 🔔&quot;<br/>
              3. View Rapido 30s countdown popup<br/>
              4. Click <strong>YES – Accept</strong> & track delivery
            </p>
            <button
              onClick={() => {
                switchDemoUser('seller-1');
                setActiveTab('home');
                setTimeout(() => triggerMockOrderBroadcast(), 500);
              }}
              className="mt-2 text-[10px] font-bold bg-emerald-600 hover:bg-emerald-500 text-white px-2 py-1 rounded-md w-full"
            >
              Trigger Rapido Dispatch Alert 🔔
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
