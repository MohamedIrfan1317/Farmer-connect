import React, { useState, useEffect } from 'react';
import { Bell, MapPin, Clock, Check, X, ShieldAlert, Navigation } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { translations } from '../../i18n/translations';
import { Order } from '../../types';

interface NewOrderModalProps {
  order: Order;
  onAccept: (orderId: string) => void;
  onReject: (orderId: string) => void;
}

export const NewOrderModal: React.FC<NewOrderModalProps> = ({ order, onAccept, onReject }) => {
  const { language } = useApp();
  const t = translations[language];

  // 30 seconds countdown like Rapido/driver dispatch
  const [secondsLeft, setSecondsLeft] = useState(30);

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          onReject(order.id);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [order.id, onReject]);

  const firstItem = order.items[0];
  const totalWeight = order.items.reduce((sum, item) => sum + item.quantityKg, 0);

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4 select-none animate-in fade-in zoom-in-95 duration-200">
      <div className="w-full max-w-md bg-white rounded-3xl overflow-hidden shadow-2xl border-4 border-emerald-500">
        
        {/* Top Flashing Banner */}
        <div className="bg-emerald-600 text-white p-4 text-center relative">
          <div className="flex items-center justify-center gap-2">
            <span className="w-3 h-3 rounded-full bg-amber-400 animate-ping"></span>
            <h2 className="text-xl font-extrabold tracking-tight">
              {t.newOrderAlert}
            </h2>
          </div>
          <p className="text-xs text-emerald-100 mt-0.5">
            {language === 'ta' ? 'அருகிலுள்ள வாங்குபவரிடமிருந்து ஆர்டர் வந்துள்ளது!' : 'Nearby buyer request broadcast'}
          </p>

          {/* Countdown Progress Bar */}
          <div className="w-full bg-emerald-900/60 h-2 rounded-full mt-3 overflow-hidden">
            <div
              className="bg-amber-400 h-full transition-all duration-1000 ease-linear rounded-full"
              style={{ width: `${(secondsLeft / 30) * 100}%` }}
            />
          </div>
          <span className="text-[11px] font-bold text-amber-200 block mt-1">
            ⏱ {secondsLeft}s left to accept
          </span>
        </div>

        {/* Order Details Body */}
        <div className="p-6 space-y-4">
          
          {/* Main Product Card */}
          <div className="bg-stone-50 p-4 rounded-2xl border border-stone-200 flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center text-3xl shrink-0">
              {firstItem?.imageEmoji || '🌾'}
            </div>
            <div className="flex-1">
              <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider">
                {language === 'ta' ? 'விளைபொருள்' : 'Product'}
              </span>
              <h3 className="text-lg font-extrabold text-stone-900 leading-tight">
                {firstItem?.productName || 'Paddy'}
              </h3>
              <p className="text-sm font-bold text-stone-700 mt-0.5">
                {language === 'ta' ? 'அளவு' : 'Quantity'}: <span className="text-emerald-700 text-base">{totalWeight} {firstItem?.unit || 'kg'}</span>
              </p>
            </div>
            <div className="text-right">
              <span className="text-xs text-stone-400 font-medium block">{t.price}</span>
              <span className="text-xl font-extrabold text-stone-900">₹{order.totalAmount}</span>
            </div>
          </div>

          {/* Location & Time Info */}
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 bg-stone-50 rounded-2xl border border-stone-200">
              <div className="flex items-center gap-1.5 text-xs text-stone-500 font-semibold mb-1">
                <MapPin className="w-4 h-4 text-emerald-600" />
                <span>{language === 'ta' ? 'தொலைவு' : 'Buyer Distance'}</span>
              </div>
              <p className="text-base font-extrabold text-stone-900">
                {order.distanceKm} km {t.distanceAway}
              </p>
              <p className="text-[11px] text-stone-500 truncate mt-0.5">
                {order.buyerLocation.address || 'Coimbatore'}
              </p>
            </div>

            <div className="p-3 bg-stone-50 rounded-2xl border border-stone-200">
              <div className="flex items-center gap-1.5 text-xs text-stone-500 font-semibold mb-1">
                <Clock className="w-4 h-4 text-amber-600" />
                <span>{language === 'ta' ? 'டெலிவரி நேரம்' : 'Expected Time'}</span>
              </div>
              <p className="text-base font-extrabold text-stone-900">
                ~{order.estimatedDeliveryMinutes} {t.minutes}
              </p>
              <p className="text-[11px] text-emerald-700 font-semibold mt-0.5">
                ⚡ Direct Route
              </p>
            </div>
          </div>

          {/* Huge Action Buttons */}
          <div className="grid grid-cols-2 gap-3 pt-2">
            
            {/* NO / REJECT BUTTON */}
            <button
              type="button"
              onClick={() => onReject(order.id)}
              className="py-4 px-4 rounded-2xl bg-stone-100 hover:bg-red-50 border-2 border-red-300 active:scale-[0.97] text-red-700 font-extrabold text-base flex items-center justify-center gap-2 transition cursor-pointer shadow-xs"
            >
              <X className="w-6 h-6 stroke-[3]" />
              <span>{t.reject}</span>
            </button>

            {/* YES / ACCEPT BUTTON */}
            <button
              type="button"
              onClick={() => onAccept(order.id)}
              className="py-4 px-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 active:scale-[0.97] text-white font-extrabold text-base flex items-center justify-center gap-2 transition cursor-pointer shadow-lg shadow-emerald-700/30"
            >
              <Check className="w-6 h-6 stroke-[3]" />
              <span>{t.accept}</span>
            </button>

          </div>

          <p className="text-center text-[11px] text-stone-400">
            {language === 'ta' 
              ? 'ஏற்றுக்கொண்டதும் வரைபட வழிகாட்டுதல் மற்றும் வாங்குபவர் விவரங்கள் தொடங்கும்.'
              : 'Accepting locks this order to your farm profile and starts GPS route.'}
          </p>
        </div>

      </div>
    </div>
  );
};
