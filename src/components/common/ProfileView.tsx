import React from 'react';
import {
  User,
  Phone,
  MapPin,
  Globe,
  ShieldCheck,
  Star,
  RotateCcw,
  LogOut,
  Sparkles,
  Check
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { translations } from '../../i18n/translations';
import { Language } from '../../types';

export const ProfileView: React.FC = () => {
  const {
    currentUser,
    language,
    setLanguage,
    logout,
    resetDemoData,
    allUsers,
    switchDemoUser
  } = useApp();

  const t = translations[language];

  if (!currentUser) return null;

  const languages: { code: Language; label: string; flag: string }[] = [
    { code: 'ta', label: 'தமிழ் (Tamil)', flag: '🇮🇳' },
    { code: 'en', label: 'English', flag: '🇬🇧' },
    { code: 'hi', label: 'हिन्दी (Hindi)', flag: '🇮🇳' }
  ];

  return (
    <div className="space-y-6 pb-28 max-w-4xl mx-auto px-4 pt-4 select-none">
      
      {/* 1. USER PROFILE HEADER BENTO CARD */}
      <div className="bg-white rounded-[2rem] p-6 border border-[#E5E9E1] shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-[#1A2E1A] text-white flex items-center justify-center text-3xl font-extrabold shadow-xs shrink-0">
            {currentUser.role === 'seller' ? '🌾' : currentUser.buyerType === 'bulk' ? '📦' : '🛒'}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-extrabold text-[#1A2E1A]">
                {currentUser.name}
              </h1>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200 text-[10px] font-bold">
                ✓ Verified {currentUser.role === 'seller' ? 'Farmer' : 'Buyer'}
              </span>
            </div>
            <p className="text-xs text-stone-600 font-mono mt-0.5">
              +91 {currentUser.phoneNumber}
            </p>
            <p className="text-xs text-stone-500 flex items-center gap-1 mt-1">
              <MapPin className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
              <span>{currentUser.location.address}, {currentUser.location.city}</span>
            </p>
          </div>
        </div>

        <div className="text-left sm:text-right pt-3 sm:pt-0 border-t sm:border-t-0 border-stone-100">
          <span className="text-[11px] text-stone-400 font-semibold block">{t.rating}</span>
          <span className="text-xl font-extrabold text-[#1A2E1A] flex sm:justify-end items-center gap-1">
            <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
            <span>{currentUser.rating || 4.9} / 5.0</span>
          </span>
          <span className="text-[11px] text-stone-500 block mt-0.5">
            {currentUser.totalDeals || 12} Successful Deals
          </span>
        </div>
      </div>

      {/* 2. LANGUAGE PREFERENCE SETTING */}
      <div className="bg-white rounded-[2rem] p-5 sm:p-6 border border-[#E5E9E1] shadow-xs space-y-3">
        <div className="flex items-center gap-2">
          <Globe className="w-5 h-5 text-emerald-700" />
          <h2 className="text-base font-extrabold text-[#1A2E1A]">
            {t.changeLanguage}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
          {languages.map(l => (
            <button
              key={l.code}
              onClick={() => setLanguage(l.code)}
              className={`p-3.5 rounded-2xl border text-left transition flex items-center justify-between cursor-pointer active:scale-95 ${
                language === l.code
                  ? 'border-emerald-700 bg-emerald-50 text-emerald-900 font-bold'
                  : 'border-[#E5E9E1] bg-[#F9FAF8] text-stone-700 hover:bg-stone-100'
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="text-xl">{l.flag}</span>
                <span className="text-xs font-bold">{l.label}</span>
              </div>
              {language === l.code && <Check className="w-4 h-4 text-emerald-700" />}
            </button>
          ))}
        </div>
      </div>

      {/* 3. CONTACT PRIVACY & SECURITY ARCHITECTURE CARD */}
      <div className="bg-[#1A2E1A] text-white rounded-[2rem] p-5 sm:p-6 shadow-xs space-y-3 border border-emerald-950">
        <div className="flex items-center gap-2 text-emerald-400 font-extrabold text-sm">
          <ShieldCheck className="w-5 h-5" />
          <span>{t.privacyBadge} • Strict Phone Number Protection</span>
        </div>
        <p className="text-xs text-stone-300 leading-relaxed">
          {language === 'ta'
            ? 'வாங்குபவர் மற்றும் விவசாயிகளின் தொலைபேசி எண்கள் பொது பக்கங்களில் மறைக்கப்பட்டு இருக்கும். ஒரு மொத்த ஒப்பந்தம் அல்லது ஆர்டர் இரு தரப்பாலும் ஏற்றுக்கொள்ளப்பட்ட பின்னரே தொடர்பு எண் பாதுகாப்பாக பகிரப்படும்.'
            : 'Farmer and Buyer mobile numbers are strictly masked on all public catalogs. Phone numbers are only revealed directly after an order or bulk deal is accepted by both parties.'}
        </p>
      </div>

      {/* 4. SWITCH DEMO ACTOR */}
      <div className="bg-white rounded-[2rem] p-5 sm:p-6 border border-[#E5E9E1] shadow-xs space-y-3">
        <h2 className="text-base font-extrabold text-[#1A2E1A]">
          {t.switchUser} (Smart India Hackathon Testing)
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {allUsers.map(u => (
            <button
              key={u.id}
              onClick={() => switchDemoUser(u.id)}
              className={`p-3 rounded-2xl border text-left flex items-center justify-between transition active:scale-95 cursor-pointer ${
                currentUser.id === u.id
                  ? 'border-emerald-700 bg-emerald-50'
                  : 'border-[#E5E9E1] bg-[#F9FAF8] hover:bg-stone-100'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <span className="text-2xl">{u.role === 'seller' ? '🌾' : u.buyerType === 'bulk' ? '📦' : '🛒'}</span>
                <div>
                  <p className="font-extrabold text-[#1A2E1A] text-xs">{u.name}</p>
                  <p className="text-[11px] text-stone-500">{u.role === 'seller' ? 'Farmer • Sulur' : u.buyerType === 'bulk' ? 'Bulk Hotel' : 'Grocery Buyer'}</p>
                </div>
              </div>
              {currentUser.id === u.id && <Check className="w-4 h-4 text-emerald-700" />}
            </button>
          ))}
        </div>
      </div>

      {/* 5. RESET DEMO & LOGOUT */}
      <div className="flex flex-col sm:flex-row gap-3 pt-2">
        <button
          onClick={resetDemoData}
          className="flex-1 py-3.5 px-4 rounded-2xl bg-[#F9FAF8] border border-[#E5E9E1] hover:bg-stone-100 text-stone-700 font-bold text-xs flex items-center justify-center gap-2 transition cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          <span>{t.resetDemo}</span>
        </button>

        <button
          onClick={logout}
          className="flex-1 py-3.5 px-4 rounded-2xl bg-red-50 border border-red-200 hover:bg-red-100 text-red-800 font-bold text-xs flex items-center justify-center gap-2 transition cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          <span>{language === 'ta' ? 'வெளியேறு (Log Out)' : 'Log Out'}</span>
        </button>
      </div>

    </div>
  );
};
