import React, { useState } from 'react';
import { Globe, Check, ArrowRight, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Language } from '../../types';

interface LanguageOption {
  code: Language;
  name: string;
  nativeName: string;
  flag: string;
  sampleText: string;
}

const LANGUAGES: LanguageOption[] = [
  {
    code: 'ta',
    name: 'Tamil',
    nativeName: 'தமிழ்',
    flag: '🇮🇳',
    sampleText: 'விவசாயியிடமிருந்து நேரடி விற்பனை'
  },
  {
    code: 'en',
    name: 'English',
    nativeName: 'English',
    flag: '🇬🇧',
    sampleText: 'Direct Farmer to Buyer Marketplace'
  },
  {
    code: 'hi',
    name: 'Hindi',
    nativeName: 'हिन्दी',
    flag: '🇮🇳',
    sampleText: 'किसान से सीधे खरीदार तक'
  }
];

export const LanguageSelect: React.FC<{ onComplete?: () => void }> = ({ onComplete }) => {
  const { language, setLanguage, completeLanguageSelect } = useApp();
  const [selected, setSelected] = useState<Language>(language);

  const handleContinue = () => {
    completeLanguageSelect(selected);
    if (onComplete) onComplete();
  };

  return (
    <div className="min-h-screen bg-[#F9FAF8] flex flex-col justify-center items-center px-4 py-8 select-none">
      <div className="w-full max-w-md bg-white rounded-[2rem] p-6 sm:p-8 shadow-xs border border-[#E5E9E1]">
        
        {/* App Emblem & Title */}
        <div className="text-center mb-6">
          <div className="w-14 h-14 bg-[#1A2E1A] rounded-2xl mx-auto flex items-center justify-center text-3xl text-white shadow-xs mb-3">
            🌾
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1A2E1A] tracking-tight">
            FarmerConnect
          </h1>
          <p className="text-stone-500 text-xs sm:text-sm mt-1">
            Choose Your Language / உங்கள் மொழியை தேர்வு செய்யவும் / अपनी भाषा चुनें
          </p>
        </div>

        {/* Language Selection List */}
        <div className="space-y-3.5 my-6">
          {LANGUAGES.map(lang => {
            const isSelected = selected === lang.code;
            return (
              <button
                key={lang.code}
                type="button"
                onClick={() => {
                  setSelected(lang.code);
                  setLanguage(lang.code);
                }}
                className={`w-full p-4 rounded-2xl border text-left transition flex items-center justify-between cursor-pointer active:scale-[0.98] ${
                  isSelected
                    ? 'border-emerald-700 bg-emerald-50/70 shadow-xs'
                    : 'border-[#E5E9E1] bg-[#F9FAF8] hover:bg-stone-100/80'
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <span className="text-3xl">{lang.flag}</span>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-lg font-bold text-[#1A2E1A] leading-tight">
                        {lang.nativeName}
                      </span>
                      <span className="text-xs font-semibold text-stone-500">
                        ({lang.name})
                      </span>
                    </div>
                    <p className="text-xs text-emerald-800 font-medium mt-0.5">
                      {lang.sampleText}
                    </p>
                  </div>
                </div>

                <div className={`w-6 h-6 rounded-full flex items-center justify-center border ${
                  isSelected ? 'bg-emerald-700 border-emerald-700 text-white' : 'border-stone-300 bg-white'
                }`}>
                  {isSelected && <Check className="w-3.5 h-3.5" />}
                </div>
              </button>
            );
          })}
        </div>

        {/* Continue Button */}
        <button
          type="button"
          onClick={handleContinue}
          className="w-full py-4 px-6 rounded-2xl bg-[#1A2E1A] hover:bg-black active:scale-[0.98] text-white font-extrabold text-base shadow-xs flex items-center justify-center gap-2 transition cursor-pointer"
        >
          <span>
            {selected === 'ta' ? 'தொடரவும்' : selected === 'hi' ? 'आगे बढ़ें' : 'Continue'}
          </span>
          <ArrowRight className="w-5 h-5 text-emerald-400" />
        </button>

        {/* Note */}
        <p className="text-[11px] text-center text-stone-400 mt-4">
          🔒 You can change your language anytime from Settings.
        </p>
      </div>
    </div>
  );
};
