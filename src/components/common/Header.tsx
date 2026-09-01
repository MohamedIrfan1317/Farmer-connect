import React, { useState } from 'react';
import { Globe, Bell, User, LogOut, Sparkles, Check, ChevronDown } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { translations } from '../../i18n/translations';
import { Language } from '../../types';
import { GlobalSearchBar } from './GlobalSearchBar';

export const Header: React.FC = () => {
  const {
    language,
    setLanguage,
    currentUser,
    allUsers,
    switchDemoUser,
    logout,
    notifications,
    triggerMockOrderBroadcast
  } = useApp();

  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const t = translations[language];

  const languages: { code: Language; label: string; sub: string; flag: string }[] = [
    { code: 'ta', label: 'தமிழ்', sub: 'Tamil', flag: '🇮🇳' },
    { code: 'en', label: 'English', sub: 'English', flag: '🇬🇧' },
    { code: 'hi', label: 'हिन्दी', sub: 'Hindi', flag: '🇮🇳' }
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#F9FAF8]/95 backdrop-blur-md border-b border-[#E5E9E1] transition-all">
      <div className="max-w-5xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2 sm:gap-4">
        
        {/* Brand Logo & Tagline */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <div className="w-10 h-10 rounded-2xl bg-[#1A2E1A] flex items-center justify-center text-white shadow-sm font-bold text-xl ring-1 ring-[#1A2E1A]/10">
            🌾
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-base sm:text-xl text-[#1A2E1A] tracking-tight">
                {t.appName}
              </span>
              <span className="text-[9px] sm:text-[10px] uppercase font-extrabold tracking-wider px-1.5 sm:px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-200/80 hidden xs:inline-block">
                Direct
              </span>
            </div>
            <p className="text-[10px] sm:text-[11px] text-stone-500 font-medium hidden md:block truncate max-w-xs">
              {currentUser?.role === 'seller' 
                ? (language === 'ta' ? 'விவசாயி நேரடி சந்தை' : language === 'hi' ? 'किसान प्रत्यक्ष बाज़ार' : 'Farmer Direct Marketplace')
                : (language === 'ta' ? 'தோட்டத்து நேரடி பசுமை' : language === 'hi' ? 'खेत से सीधा ताज़ा' : 'Farm Direct to Consumer')}
            </p>
          </div>
        </div>

        {/* Global Marketplace Search Bar */}
        <div className="flex-1 max-w-xs sm:max-w-sm md:max-w-md mx-1 sm:mx-2">
          <GlobalSearchBar />
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          
          {/* Quick Demo Broadcast Button */}
          {currentUser?.role === 'seller' && (
            <button
              onClick={triggerMockOrderBroadcast}
              className="hidden md:flex items-center gap-1.5 px-3.5 py-1.5 rounded-2xl bg-amber-500/10 text-amber-900 border border-amber-300/80 text-xs font-bold hover:bg-amber-500/20 transition active:scale-95 cursor-pointer shadow-xs"
              title="Simulate incoming Rapido-style order alert"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              <span>Simulate Order 🔔</span>
            </button>
          )}

          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => {
                setNotifOpen(!notifOpen);
                setLangMenuOpen(false);
                setUserMenuOpen(false);
              }}
              className="relative p-2.5 rounded-2xl bg-white border border-[#E5E9E1] text-[#1A2E1A] hover:bg-stone-50 transition shadow-xs cursor-pointer"
              aria-label="Notifications"
            >
              <Bell className="w-4 h-4" />
              {notifications.length > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-emerald-600 rounded-full ring-2 ring-white"></span>
              )}
            </button>

            {notifOpen && (
              <div className="absolute right-0 mt-2 w-72 sm:w-80 bg-white rounded-3xl shadow-xl border border-[#E5E9E1] p-2 z-50 animate-in fade-in zoom-in-95 duration-100">
                <div className="px-3.5 py-2 border-b border-stone-100 flex items-center justify-between">
                  <span className="text-xs font-extrabold text-[#1A2E1A] uppercase tracking-wider">
                    {language === 'ta' ? 'அறிவிப்புகள்' : language === 'hi' ? 'सूचनाएं' : 'Notifications'}
                  </span>
                  <span className="text-[10px] text-stone-500 font-bold bg-stone-100 px-2 py-0.5 rounded-full">{notifications.length} recent</span>
                </div>
                <div className="max-h-64 overflow-y-auto divide-y divide-stone-100">
                  {notifications.length === 0 ? (
                    <div className="p-4 text-center text-xs text-stone-400 font-medium">
                      {language === 'ta' ? 'புதிய அறிவிப்புகள் இல்லை' : 'No new notifications'}
                    </div>
                  ) : (
                    notifications.map(n => (
                      <div key={n.id} className="p-3 hover:bg-[#F9FAF8] rounded-2xl transition text-xs">
                        <p className="font-bold text-[#1A2E1A]">{n.title}</p>
                        <p className="text-stone-600 mt-0.5 leading-relaxed">{n.message}</p>
                        <span className="text-[10px] text-stone-400 mt-1 block font-medium">Just now</span>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Language Switcher Dropdown */}
          <div className="relative">
            <button
              onClick={() => {
                setLangMenuOpen(!langMenuOpen);
                setUserMenuOpen(false);
                setNotifOpen(false);
              }}
              className="flex items-center gap-1.5 px-3 py-2 rounded-2xl border border-[#E5E9E1] bg-white hover:bg-stone-50 text-[#1A2E1A] transition text-xs font-bold shadow-xs cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5 text-emerald-700" />
              <span className="uppercase tracking-wider">{language}</span>
              <ChevronDown className="w-3 h-3 text-stone-400" />
            </button>

            {langMenuOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-3xl shadow-xl border border-[#E5E9E1] p-1.5 z-50 animate-in fade-in zoom-in-95 duration-100 space-y-1">
                {languages.map(l => (
                  <button
                    key={l.code}
                    onClick={() => {
                      setLanguage(l.code);
                      setLangMenuOpen(false);
                    }}
                    className={`w-full text-left px-3 py-2 rounded-2xl flex items-center justify-between transition text-xs cursor-pointer ${
                      language === l.code ? 'font-extrabold text-emerald-900 bg-emerald-50 border border-emerald-200/60' : 'text-[#1A2E1A] hover:bg-stone-50 font-medium'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span className="text-base">{l.flag}</span>
                      <span>{l.label}</span>
                    </span>
                    {language === l.code && <Check className="w-3.5 h-3.5 text-emerald-700" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* User Account / Actor Switcher */}
          {currentUser && (
            <div className="relative">
              <button
                onClick={() => {
                  setUserMenuOpen(!userMenuOpen);
                  setLangMenuOpen(false);
                  setNotifOpen(false);
                }}
                className="flex items-center gap-2 p-1 sm:px-2.5 sm:py-1.5 rounded-2xl border border-[#E5E9E1] bg-white hover:bg-stone-50 text-[#1A2E1A] transition text-xs font-bold shadow-xs cursor-pointer"
              >
                <div className={`w-7 h-7 rounded-xl flex items-center justify-center text-white text-xs font-bold shadow-xs ${
                  currentUser.role === 'seller' ? 'bg-[#1A2E1A]' : 'bg-emerald-700'
                }`}>
                  {currentUser.role === 'seller' ? '🌾' : '🛒'}
                </div>
                <div className="hidden sm:block text-left">
                  <p className="leading-tight truncate max-w-[90px] font-extrabold text-[#1A2E1A]">
                    {currentUser.name.split(' ')[0]}
                  </p>
                  <p className="text-[10px] text-stone-500 uppercase font-semibold leading-none mt-0.5">
                    {currentUser.role === 'seller' ? 'Farmer' : currentUser.buyerType === 'bulk' ? 'Bulk' : 'Grocery'}
                  </p>
                </div>
                <ChevronDown className="w-3 h-3 text-stone-400 hidden sm:block" />
              </button>

              {userMenuOpen && (
                <div className="absolute right-0 mt-2 w-64 bg-white rounded-3xl shadow-xl border border-[#E5E9E1] p-2 z-50 animate-in fade-in zoom-in-95 duration-100 space-y-1">
                  <div className="px-3 py-2 border-b border-stone-100">
                    <p className="text-xs font-extrabold text-[#1A2E1A]">{currentUser.name}</p>
                    <p className="text-[11px] text-stone-500 font-mono">+91 {currentUser.phoneNumber}</p>
                    <div className="mt-1.5 flex items-center justify-between gap-1">
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-100 text-emerald-900 border border-emerald-200">
                        {currentUser.role === 'seller' ? '🌾 Active Farmer' : currentUser.buyerType === 'bulk' ? '📦 Bulk Buyer' : '🛒 Grocery Buyer'}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[10px] font-extrabold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200" title="Firestore Database Live">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                        <span>DB Live</span>
                      </span>
                    </div>
                  </div>

                  {/* Switch Demo Persona */}
                  <div className="px-3 pt-2 text-[10px] font-extrabold text-stone-400 uppercase tracking-wider">
                    {t.switchUser}
                  </div>
                  {allUsers.map(u => (
                    <button
                      key={u.id}
                      onClick={() => {
                        switchDemoUser(u.id);
                        setUserMenuOpen(false);
                      }}
                      className={`w-full text-left px-3 py-2 rounded-2xl flex items-center justify-between transition text-xs cursor-pointer ${
                        currentUser.id === u.id ? 'bg-emerald-50 font-extrabold text-emerald-900 border border-emerald-200/70' : 'text-[#1A2E1A] hover:bg-stone-50'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-base">{u.role === 'seller' ? '🌾' : u.buyerType === 'bulk' ? '📦' : '🛒'}</span>
                        <div>
                          <p className="leading-tight font-bold text-[#1A2E1A]">{u.name}</p>
                          <p className="text-[10px] text-stone-500">{u.role === 'seller' ? 'Farmer • Sulur' : u.buyerType === 'bulk' ? 'Bulk • Hotel' : 'Grocery Buyer'}</p>
                        </div>
                      </div>
                      {currentUser.id === u.id && <Check className="w-3.5 h-3.5 text-emerald-700" />}
                    </button>
                  ))}

                  <div className="border-t border-stone-100 mt-1 pt-1">
                    <button
                      onClick={() => {
                        logout();
                        setUserMenuOpen(false);
                      }}
                      className="w-full text-left px-3 py-2 rounded-2xl flex items-center gap-2 text-xs text-red-600 hover:bg-red-50 font-bold transition cursor-pointer"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>{language === 'ta' ? 'வெளியேறு' : language === 'hi' ? 'लॉगआउट' : 'Log Out'}</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

        </div>
      </div>
    </header>
  );
};
