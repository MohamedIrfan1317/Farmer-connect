import React, { useState } from 'react';
import { Phone, ShieldCheck, ArrowRight, CheckCircle2, User, ShoppingBag, Store, RotateCcw, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { translations } from '../../i18n/translations';
import { UserRole, BuyerType } from '../../types';

export const PhoneOtpLogin: React.FC<{ onComplete?: () => void }> = ({ onComplete }) => {
  const { language, loginWithPhone } = useApp();
  const t = translations[language];

  const [step, setStep] = useState<'PHONE' | 'OTP' | 'ROLE_SELECT' | 'BUYER_TYPE'>('PHONE');
  const [phoneNumber, setPhoneNumber] = useState('9842155678');
  const [otp, setOtp] = useState('1234');
  const [error, setError] = useState('');
  const [selectedRole, setSelectedRole] = useState<UserRole>('seller');
  const [buyerType, setBuyerType] = useState<BuyerType>('grocery');
  const [userName, setUserName] = useState('');

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanPhone = phoneNumber.replace(/\D/g, '');
    if (cleanPhone.length < 10) {
      setError(language === 'ta' ? 'சரியான 10 இலக்க எண்ணை உள்ளிடவும்' : language === 'hi' ? 'कृपया सही 10 अंकों का नंबर दर्ज करें' : 'Please enter a valid 10-digit mobile number');
      return;
    }
    setError('');
    setOtp('1234'); // Demo auto-fill
    setStep('OTP');
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.length !== 4) {
      setError(language === 'ta' ? '4 இலக்க OTP உள்ளிடவும்' : language === 'hi' ? 'कृपया 4 अंकों का OTP दर्ज करें' : 'Enter 4-digit OTP');
      return;
    }
    setError('');
    setStep('ROLE_SELECT');
  };

  const handleRoleSelect = (role: UserRole) => {
    setSelectedRole(role);
    if (role === 'buyer') {
      setStep('BUYER_TYPE');
    } else {
      // Seller role selected -> login
      loginWithPhone(phoneNumber, 'seller', undefined, userName || undefined);
      if (onComplete) onComplete();
    }
  };

  const handleBuyerTypeSelect = (type: BuyerType) => {
    setBuyerType(type);
    loginWithPhone(phoneNumber, 'buyer', type, userName || undefined);
    if (onComplete) onComplete();
  };

  return (
    <div className="min-h-screen bg-stone-100 flex flex-col justify-center items-center px-4 py-8 select-none">
      <div className="w-full max-w-md bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-stone-200">
        
        {/* Top Header */}
        <div className="text-center mb-6">
          <div className="w-14 h-14 bg-emerald-600 rounded-2xl mx-auto flex items-center justify-center text-3xl text-white shadow-md mb-2">
            🌾
          </div>
          <h1 className="text-2xl font-extrabold text-stone-900 tracking-tight">
            FarmerConnect
          </h1>
          <p className="text-stone-500 text-xs mt-0.5">
            {t.tagline}
          </p>
        </div>

        {/* STEP 1: PHONE NUMBER INPUT */}
        {step === 'PHONE' && (
          <form onSubmit={handleSendOtp} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-2">
                {t.enterPhone}
              </label>
              <div className="flex items-center rounded-2xl border-2 border-stone-200 bg-stone-50 focus-within:border-emerald-600 focus-within:bg-white overflow-hidden transition p-1">
                <div className="px-3 py-2.5 flex items-center gap-1.5 font-bold text-stone-700 border-r border-stone-200">
                  <span>🇮🇳</span>
                  <span>+91</span>
                </div>
                <input
                  type="tel"
                  maxLength={10}
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, ''))}
                  placeholder={t.phonePlaceholder}
                  className="w-full px-3 py-2.5 bg-transparent font-mono text-lg font-bold text-stone-900 focus:outline-hidden"
                  autoFocus
                />
              </div>
              {error && <p className="text-red-600 text-xs mt-1.5 font-medium">{error}</p>}
            </div>

            {/* Quick Demo Pre-filled Numbers */}
            <div className="bg-stone-50 p-3 rounded-xl border border-stone-200 text-xs">
              <span className="text-[11px] font-bold text-stone-500 block mb-1.5">
                ⚡ Demo Quick Select:
              </span>
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() => setPhoneNumber('9842155678')}
                  className="text-left p-1.5 bg-white border border-stone-200 rounded-lg hover:border-emerald-500 transition text-[11px] font-medium text-stone-700"
                >
                  🌾 Farmer Selvam (98421...)
                </button>
                <button
                  type="button"
                  onClick={() => setPhoneNumber('9443211987')}
                  className="text-left p-1.5 bg-white border border-stone-200 rounded-lg hover:border-blue-500 transition text-[11px] font-medium text-stone-700"
                >
                  🛒 Grocery Buyer (94432...)
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-4 px-6 rounded-2xl bg-emerald-600 hover:bg-emerald-700 active:scale-[0.98] text-white font-bold text-base shadow-md flex items-center justify-center gap-2 transition"
            >
              <span>{t.sendOtp}</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </form>
        )}

        {/* STEP 2: OTP VERIFICATION */}
        {step === 'OTP' && (
          <form onSubmit={handleVerifyOtp} className="space-y-4">
            <div className="text-center">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-semibold border border-emerald-200 mb-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>{t.otpSentTo} {phoneNumber}</span>
              </div>
              <p className="text-xs text-stone-500">{t.enterOtp}</p>
            </div>

            {/* OTP Input */}
            <div className="flex justify-center gap-2.5 py-2">
              {[0, 1, 2, 3].map((idx) => (
                <input
                  key={idx}
                  type="text"
                  maxLength={1}
                  value={otp[idx] || ''}
                  onChange={(e) => {
                    const val = e.target.value;
                    const newOtp = otp.split('');
                    newOtp[idx] = val;
                    setOtp(newOtp.join('').slice(0, 4));
                  }}
                  className="w-13 h-14 text-center font-mono text-2xl font-extrabold rounded-2xl border-2 border-stone-300 bg-stone-50 focus:border-emerald-600 focus:bg-white focus:outline-hidden transition"
                />
              ))}
            </div>

            {/* Demo Auto-Fill Banner */}
            <div className="bg-amber-50 border border-amber-200 p-2.5 rounded-xl text-center text-xs text-amber-800 flex items-center justify-center gap-1.5">
              <Sparkles className="w-4 h-4 text-amber-600 shrink-0" />
              <span>{t.mockOtpHint}</span>
            </div>

            {error && <p className="text-red-600 text-xs text-center font-medium">{error}</p>}

            <button
              type="submit"
              className="w-full py-4 px-6 rounded-2xl bg-emerald-600 hover:bg-emerald-700 active:scale-[0.98] text-white font-bold text-base shadow-md flex items-center justify-center gap-2 transition"
            >
              <CheckCircle2 className="w-5 h-5" />
              <span>{t.verifyOtp}</span>
            </button>

            <button
              type="button"
              onClick={() => setStep('PHONE')}
              className="w-full py-2 text-stone-500 hover:text-stone-800 text-xs font-semibold"
            >
              ← Change Mobile Number
            </button>
          </form>
        )}

        {/* STEP 3: SELECT ACCOUNT TYPE */}
        {step === 'ROLE_SELECT' && (
          <div className="space-y-4 animate-in fade-in duration-200">
            <div className="text-center">
              <h2 className="text-lg font-bold text-stone-900">
                {t.selectAccountType}
              </h2>
              <p className="text-xs text-stone-500 mt-0.5">
                {language === 'ta' ? 'விவசாயியா அல்லது வாங்குபவரா என்பதை தேர்ந்தெடுக்கவும்' : 'Choose how you want to use FarmerConnect'}
              </p>
            </div>

            <div className="space-y-3 pt-2">
              {/* SELLER BUTTON */}
              <button
                type="button"
                onClick={() => handleRoleSelect('seller')}
                className="w-full p-4 rounded-2xl border-2 border-emerald-500 bg-emerald-50/60 hover:bg-emerald-100/80 transition text-left flex items-start gap-4 active:scale-[0.98] shadow-xs cursor-pointer"
              >
                <div className="w-12 h-12 rounded-xl bg-emerald-600 text-white flex items-center justify-center text-2xl shrink-0">
                  🌾
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-stone-900">
                    {t.sellerRoleTitle}
                  </h3>
                  <p className="text-xs text-emerald-900/80 mt-0.5 leading-relaxed">
                    {t.sellerRoleDesc}
                  </p>
                </div>
              </button>

              {/* BUYER BUTTON */}
              <button
                type="button"
                onClick={() => handleRoleSelect('buyer')}
                className="w-full p-4 rounded-2xl border-2 border-blue-500 bg-blue-50/60 hover:bg-blue-100/80 transition text-left flex items-start gap-4 active:scale-[0.98] shadow-xs cursor-pointer"
              >
                <div className="w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center text-2xl shrink-0">
                  🛒
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-stone-900">
                    {t.buyerRoleTitle}
                  </h3>
                  <p className="text-xs text-blue-900/80 mt-0.5 leading-relaxed">
                    {t.buyerRoleDesc}
                  </p>
                </div>
              </button>
            </div>
          </div>
        )}

        {/* STEP 4: SELECT BUYER TYPE (Grocery vs Bulk) */}
        {step === 'BUYER_TYPE' && (
          <div className="space-y-4 animate-in fade-in duration-200">
            <div className="text-center">
              <h2 className="text-lg font-bold text-stone-900">
                {t.selectBuyerType}
              </h2>
              <p className="text-xs text-stone-500 mt-0.5">
                {language === 'ta' ? 'உங்கள் தேவையை தேர்வு செய்யவும்' : 'Select your buying category'}
              </p>
            </div>

            <div className="space-y-3 pt-2">
              {/* GROCERY BUYER */}
              <button
                type="button"
                onClick={() => handleBuyerTypeSelect('grocery')}
                className="w-full p-4 rounded-2xl border-2 border-stone-200 hover:border-emerald-500 bg-stone-50 hover:bg-emerald-50/60 transition text-left flex items-start gap-4 active:scale-[0.98] cursor-pointer"
              >
                <div className="w-12 h-12 rounded-xl bg-emerald-600 text-white flex items-center justify-center text-2xl shrink-0">
                  🛒
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-stone-900">
                    {t.groceryBuyerTitle}
                  </h3>
                  <p className="text-xs text-stone-600 mt-0.5 leading-relaxed">
                    {t.groceryBuyerDesc}
                  </p>
                </div>
              </button>

              {/* BULK BUYER */}
              <button
                type="button"
                onClick={() => handleBuyerTypeSelect('bulk')}
                className="w-full p-4 rounded-2xl border-2 border-stone-200 hover:border-amber-500 bg-stone-50 hover:bg-amber-50/60 transition text-left flex items-start gap-4 active:scale-[0.98] cursor-pointer"
              >
                <div className="w-12 h-12 rounded-xl bg-amber-600 text-white flex items-center justify-center text-2xl shrink-0">
                  📦
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-stone-900">
                    {t.bulkBuyerTitle}
                  </h3>
                  <p className="text-xs text-stone-600 mt-0.5 leading-relaxed">
                    {t.bulkBuyerDesc}
                  </p>
                </div>
              </button>
            </div>

            <button
              type="button"
              onClick={() => setStep('ROLE_SELECT')}
              className="w-full py-2 text-stone-500 hover:text-stone-800 text-xs font-semibold"
            >
              ← Back to Role Selection
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
