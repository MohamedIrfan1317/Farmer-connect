import React, { useState } from 'react';
import { ArrowRight, Sparkles, ShieldCheck, CheckCircle2, ChevronRight, MapPin, Truck, PhoneCall } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { translations } from '../../i18n/translations';

export const LandingPage: React.FC<{ onGetStarted: () => void }> = ({ onGetStarted }) => {
  const { language, setLanguage } = useApp();
  const t = translations[language];
  const [showHowItWorks, setShowHowItWorks] = useState(false);

  return (
    <div className="min-h-screen bg-[#F9FAF8] text-[#1A2E1A] flex flex-col justify-between selection:bg-emerald-700 selection:text-white select-none">
      
      {/* Header */}
      <header className="max-w-5xl mx-auto w-full px-4 sm:px-6 py-5 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-11 h-11 rounded-2xl bg-[#1A2E1A] flex items-center justify-center text-white text-2xl shadow-xs">
            🌾
          </div>
          <div>
            <span className="font-extrabold text-xl sm:text-2xl text-[#1A2E1A] tracking-tight">
              {t.appName}
            </span>
            <span className="block text-[11px] font-bold text-emerald-800 uppercase tracking-wider">
              {language === 'ta' ? 'விவசாயிகள் நேரடி சந்தை' : language === 'hi' ? 'किसान प्रत्यक्ष बाज़ार' : 'Direct Farmer Marketplace'}
            </span>
          </div>
        </div>

        {/* Language selector in landing header */}
        <div className="flex items-center gap-1 bg-white p-1 rounded-2xl border border-[#E5E9E1] shadow-xs text-xs font-bold">
          <button
            onClick={() => setLanguage('ta')}
            className={`px-3 py-1.5 rounded-xl transition cursor-pointer ${language === 'ta' ? 'bg-[#1A2E1A] text-white' : 'text-stone-700 hover:bg-stone-50'}`}
          >
            தமிழ்
          </button>
          <button
            onClick={() => setLanguage('en')}
            className={`px-3 py-1.5 rounded-xl transition cursor-pointer ${language === 'en' ? 'bg-[#1A2E1A] text-white' : 'text-stone-700 hover:bg-stone-50'}`}
          >
            English
          </button>
          <button
            onClick={() => setLanguage('hi')}
            className={`px-3 py-1.5 rounded-xl transition cursor-pointer ${language === 'hi' ? 'bg-[#1A2E1A] text-white' : 'text-stone-700 hover:bg-stone-50'}`}
          >
            हिन्दी
          </button>
        </div>
      </header>

      {/* Main Hero Section */}
      <main className="max-w-4xl mx-auto w-full px-4 py-8 sm:py-12 flex flex-col items-center text-center">
        
        {/* Trust Pill */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-200 mb-6 shadow-xs">
          <Sparkles className="w-4 h-4 text-emerald-700" />
          <span>
            {language === 'ta' ? '0% இடைத்தரகர் கமிஷன் • 100% நேரடி வருமானம்' : language === 'hi' ? '0% दलाली • 100% प्रत्यक्ष लाभ' : 'Zero Middlemen Commission • 100% Direct'}
          </span>
        </div>

        {/* Title */}
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-[#1A2E1A] tracking-tight leading-[1.15] max-w-3xl">
          {language === 'ta' ? (
            <>விவசாயியிடமிருந்து வாங்குபவருக்கு — <span className="text-emerald-800 underline decoration-emerald-300 decoration-wavy">எளிய, நேரடி, வெளிப்படையான</span> சந்தை</>
          ) : language === 'hi' ? (
            <>किसान से सीधे खरीदार तक — <span className="text-emerald-800 underline decoration-emerald-300 decoration-wavy">सरल, प्रत्यक्ष, पारदर्शी</span> बाज़ार</>
          ) : (
            <>From Farmer to Buyer — <span className="text-emerald-800 underline decoration-emerald-300 decoration-wavy">Simple, Direct, Transparent</span>.</>
          )}
        </h1>

        {/* Subtitle */}
        <p className="text-base sm:text-lg text-stone-600 mt-4 max-w-2xl leading-relaxed">
          {language === 'ta' 
            ? 'உடனடி ஆர்டர் ஒலி எச்சரிக்கை, நேரடி ஜிபிஎஸ் கண்காணிப்பு, மொத்த கொள்முதல் ஒப்பந்தங்கள் மற்றும் பாதுகாப்பான தொலைபேசி பகிர்வுடன் கூடிய அதிநவீன தளம்.'
            : language === 'hi'
            ? 'रियल-टाइम ऑर्डर अलर्ट, लाइव जीपीएस ट्रैकिंग, थोक मांग और गोपनीय फोन नंबर सुरक्षा के साथ किसानों का अपना मंच।'
            : 'Inspired by real-time ride-hailing simplicity: instant nearby order broadcast, live GPS tracking, bulk supply deals, and privacy-protected direct contact.'}
        </p>

        {/* CTA Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 mt-8 w-full max-w-md">
          <button
            onClick={onGetStarted}
            className="w-full sm:w-auto flex-1 py-4 px-8 rounded-2xl bg-[#1A2E1A] hover:bg-black active:scale-[0.98] text-white font-extrabold text-base sm:text-lg shadow-xs flex items-center justify-center gap-2.5 transition cursor-pointer"
          >
            <span>
              {language === 'ta' ? 'தொடங்குக (GET STARTED)' : language === 'hi' ? 'शुरू करें (GET STARTED)' : 'GET STARTED'}
            </span>
            <ArrowRight className="w-5 h-5 text-emerald-400" />
          </button>

          <button
            onClick={() => setShowHowItWorks(!showHowItWorks)}
            className="w-full sm:w-auto py-4 px-6 rounded-2xl bg-white hover:bg-stone-50 border border-[#E5E9E1] active:scale-[0.98] text-[#1A2E1A] font-bold text-base shadow-xs flex items-center justify-center gap-2 transition cursor-pointer"
          >
            <span>
              {language === 'ta' ? 'எப்படி செயல்படுகிறது?' : language === 'hi' ? 'यह कैसे काम करता है?' : 'HOW IT WORKS'}
            </span>
          </button>
        </div>

        {/* 3-Step Bento Box Section */}
        <div className="w-full max-w-3xl mt-12 bg-white rounded-[2rem] p-6 sm:p-8 border border-[#E5E9E1] shadow-xs">
          <h2 className="text-xs font-extrabold text-stone-400 uppercase tracking-widest mb-6">
            {language === 'ta' ? 'எளிமையான 3 படிகள்' : language === 'hi' ? '3 सरल चरण' : 'HOW IT WORKS IN 3 SIMPLE STEPS'}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 relative">
            
            {/* Step 1 */}
            <div className="flex flex-col items-center text-center p-5 rounded-2xl bg-[#F9FAF8] border border-[#E5E9E1]">
              <div className="w-14 h-14 rounded-2xl bg-white border border-[#E5E9E1] text-emerald-800 flex items-center justify-center text-3xl mb-3 shadow-xs">
                🌾
              </div>
              <span className="text-xs font-bold text-emerald-800 mb-1">
                {language === 'ta' ? 'படி 1' : language === 'hi' ? 'चरण 1' : 'STEP 1'}
              </span>
              <h3 className="font-extrabold text-[#1A2E1A] text-base">
                {language === 'ta' ? 'விவசாயி விளைபொருளை பட்டியலிடுகிறார்' : language === 'hi' ? 'किसान फसल सूची बनाते हैं' : 'Farmer lists product'}
              </h3>
              <p className="text-xs text-stone-500 mt-1 leading-snug">
                {language === 'ta' ? 'நெல், காய்கறி, பழங்களின் இருப்பு மற்றும் விலையை பதிவிடலாம்.' : 'Add available crop, price per kg, and stock availability.'}
              </p>
            </div>

            {/* Step 2 */}
            <div className="flex flex-col items-center text-center p-5 rounded-2xl bg-[#F9FAF8] border border-[#E5E9E1]">
              <div className="w-14 h-14 rounded-2xl bg-white border border-[#E5E9E1] text-blue-800 flex items-center justify-center text-3xl mb-3 shadow-xs">
                📱
              </div>
              <span className="text-xs font-bold text-blue-800 mb-1">
                {language === 'ta' ? 'படி 2' : language === 'hi' ? 'चरण 2' : 'STEP 2'}
              </span>
              <h3 className="font-extrabold text-[#1A2E1A] text-base">
                {language === 'ta' ? 'வாங்குபவர் ஆர்டர் செய்கிறார்' : language === 'hi' ? 'खरीदार ऑर्डर देते हैं' : 'Buyer places order'}
              </h3>
              <p className="text-xs text-stone-500 mt-1 leading-snug">
                {language === 'ta' ? 'சில்லறை அல்லது மொத்த தேவையை அனுப்புகிறார். அருகிலுள்ள விவசாயிகளுக்கு உடனடி அறிவிப்பு செல்லும்.' : 'Request is broadcasted to all eligible nearby farmers in real-time.'}
              </p>
            </div>

            {/* Step 3 */}
            <div className="flex flex-col items-center text-center p-5 rounded-2xl bg-[#F9FAF8] border border-[#E5E9E1]">
              <div className="w-14 h-14 rounded-2xl bg-white border border-[#E5E9E1] text-amber-800 flex items-center justify-center text-3xl mb-3 shadow-xs">
                🚚
              </div>
              <span className="text-xs font-bold text-amber-800 mb-1">
                {language === 'ta' ? 'படி 3' : language === 'hi' ? 'चरण 3' : 'STEP 3'}
              </span>
              <h3 className="font-extrabold text-[#1A2E1A] text-base">
                {language === 'ta' ? 'விவசாயி டெலிவரி செய்கிறார்' : language === 'hi' ? 'किसान डिलीवरी करते हैं' : 'Farmer delivers'}
              </h3>
              <p className="text-xs text-stone-500 mt-1 leading-snug">
                {language === 'ta' ? 'நேரடி ஜிபிஎஸ் வழிகாட்டுதலுடன் விரைவு டெலிவரி மற்றும் நேரடி கட்டணம்.' : 'Live tracking, direct deal negotiation, and fair instant payout.'}
              </p>
            </div>

          </div>
        </div>

        {/* Feature Highlights Bento Sub-Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 w-full max-w-3xl">
          <div className="bg-white p-4 rounded-2xl border border-[#E5E9E1] text-center shadow-xs">
            <span className="text-2xl block mb-1">🔔</span>
            <p className="font-extrabold text-xs text-[#1A2E1A]">
              {language === 'ta' ? 'உடனடி அறிவிப்பு' : 'Real-Time Alert'}
            </p>
            <p className="text-[10px] text-stone-500">Rapido-style broadcast</p>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-[#E5E9E1] text-center shadow-xs">
            <span className="text-2xl block mb-1">📍</span>
            <p className="font-extrabold text-xs text-[#1A2E1A]">
              {language === 'ta' ? 'நேரடி கண்காணிப்பு' : 'Live Tracking'}
            </p>
            <p className="text-[10px] text-stone-500">Map & ETA updates</p>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-[#E5E9E1] text-center shadow-xs">
            <span className="text-2xl block mb-1">🔒</span>
            <p className="font-extrabold text-xs text-[#1A2E1A]">
              {language === 'ta' ? 'எண் பாதுகாப்பு' : 'Phone Privacy'}
            </p>
            <p className="text-[10px] text-stone-500">Revealed only on deal</p>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-[#E5E9E1] text-center shadow-xs">
            <span className="text-2xl block mb-1">🗣️</span>
            <p className="font-extrabold text-xs text-[#1A2E1A]">
              {language === 'ta' ? '3 மொழிகள்' : '3 Languages'}
            </p>
            <p className="text-[10px] text-stone-500">Tamil, English, Hindi</p>
          </div>
        </div>

      </main>

      {/* Footer */}
      <footer className="max-w-4xl mx-auto w-full px-4 py-6 border-t border-[#E5E9E1] text-center text-xs text-stone-500">
        <p className="font-medium">
          🌱 FarmerConnect • Smart India Hackathon (SIH) Prototype • Farmer-First Marketplace Architecture
        </p>
      </footer>
    </div>
  );
};
