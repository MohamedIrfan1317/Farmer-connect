import React, { useEffect, useState } from 'react';
import {
  MapPin,
  Phone,
  Clock,
  CheckCircle2,
  AlertCircle,
  Truck,
  Sparkles,
  RefreshCw,
  Share2,
  Navigation,
  ShieldCheck
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useApp } from '../../../context/AppContext';
import { translations } from '../../../i18n/translations';
import { InteractiveMap } from '../../common/InteractiveMap';
import { Order, OrderStatus } from '../../../types';

export const OrderTrackingView: React.FC = () => {
  const {
    language,
    orders,
    activeOrder,
    sellerAcceptOrder,
    advanceOrderStatus,
    switchDemoUser,
    setActiveTab,
    currentUser
  } = useApp();

  const t = translations[language];

  // Get the most relevant order to track
  const currentOrder = activeOrder || orders[0];

  const [simulatedDistance, setSimulatedDistance] = useState<number>(3.4);
  const [simulatedEta, setSimulatedEta] = useState<number>(25);

  // Trigger confetti when order status hits DELIVERED
  useEffect(() => {
    if (currentOrder?.status === 'DELIVERED') {
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch {}
    }
  }, [currentOrder?.status]);

  // Simulate auto progression timer for smooth demo evaluation if desired
  useEffect(() => {
    if (!currentOrder) return;

    if (currentOrder.status === 'SELLER_TRAVELLING') {
      const interval = setInterval(() => {
        setSimulatedDistance(prev => (prev > 0.4 ? Number((prev - 0.3).toFixed(1)) : 0.2));
        setSimulatedEta(prev => (prev > 2 ? prev - 2 : 1));
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [currentOrder?.status]);

  if (!currentOrder) {
    return (
      <div className="max-w-md mx-auto px-4 py-16 text-center space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-stone-100 mx-auto flex items-center justify-center text-3xl">
          📦
        </div>
        <h2 className="text-xl font-bold text-stone-800">
          {language === 'ta' ? 'செயலில் உள்ள ஆர்டர்கள் இல்லை' : 'No active orders right now'}
        </h2>
        <p className="text-xs text-stone-500">
          {language === 'ta' ? 'விவசாயிகளிடமிருந்து புதிய விளைபொருட்களை ஆர்டர் செய்ய கூடைக்கு செல்லவும்.' : 'Explore fresh harvest and place an order to track live.'}
        </p>
        <button
          onClick={() => setActiveTab('products')}
          className="px-6 py-3 rounded-2xl bg-emerald-600 text-white font-bold text-xs shadow-md hover:bg-emerald-700 transition"
        >
          {language === 'ta' ? 'விளைபொருட்களைப் பார்' : 'Browse Produce'} →
        </button>
      </div>
    );
  }

  const isSearching = currentOrder.status === 'ORDER_PLACED' || currentOrder.status === 'SELLERS_NOTIFIED';
  const isAccepted = ['SELLER_ACCEPTED', 'SELLER_ASSIGNED', 'SELLER_TRAVELLING', 'ARRIVING', 'DELIVERED'].includes(currentOrder.status);

  return (
    <div className="space-y-5 pb-28 max-w-4xl mx-auto px-4 pt-4 select-none">
      
      {/* 1. TOP HEADER & STATUS BAR */}
      <div className="flex items-center justify-between">
        <div>
          <span className="text-[11px] font-bold text-stone-400 uppercase tracking-widest block">
            Order #{currentOrder.id}
          </span>
          <h1 className="text-xl sm:text-2xl font-extrabold text-[#1A2E1A] leading-tight">
            {currentOrder.status === 'DELIVERED'
              ? t.orderDelivered
              : isAccepted
              ? t.orderAccepted
              : t.findingSellers}
          </h1>
        </div>

        <span className={`px-3 py-1.5 rounded-2xl text-xs font-extrabold flex items-center gap-1.5 border shadow-xs ${
          currentOrder.status === 'DELIVERED'
            ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
            : isAccepted
            ? 'bg-blue-50 text-blue-800 border-blue-200'
            : 'bg-amber-50 text-amber-800 border-amber-300 animate-pulse'
        }`}>
          <span className="w-2 h-2 rounded-full bg-current"></span>
          <span>{currentOrder.status.replace(/_/g, ' ')}</span>
        </span>
      </div>

      {/* 2. RAPIDO BROADCAST SEARCH BANNER (WHEN NOT ACCEPTED YET) */}
      {isSearching && (
        <div className="bg-[#F9FAF8] rounded-[2rem] p-5 border border-amber-300/80 shadow-xs space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-500 text-white flex items-center justify-center animate-spin shrink-0">
              <RefreshCw className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-[#1A2E1A] text-base">
                {t.findingSellers}
              </h3>
              <p className="text-xs text-stone-600">
                {t.sellersNotified} (Search radius: {currentOrder.searchRadiusKm} km)
              </p>
            </div>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-center gap-2">
            {/* Quick Button for demo evaluation */}
            <button
              onClick={() => sellerAcceptOrder(currentOrder.id)}
              className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs shadow-xs flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>[Demo Action] Accept as Farmer Selvam ✅</span>
            </button>
            <span className="text-[11px] text-stone-500">
              {language === 'ta' ? 'அல்லது மேலே உள்ள "Farmer A" பட்டனை அழுத்தவும்' : 'or switch to Farmer A persona to view driver notification'}
            </span>
          </div>
        </div>
      )}

      {/* 3. LIVE INTERACTIVE MAP */}
      <InteractiveMap
        status={currentOrder.status}
        isSearching={isSearching}
        searchRadiusKm={currentOrder.searchRadiusKm}
        sellerLocation={currentOrder.sellerLocation}
        buyerLocation={currentOrder.buyerLocation}
        distanceKm={simulatedDistance}
        etaMinutes={simulatedEta}
        height="h-72 sm:h-80"
      />

      {/* 4. FARMER FOUND CARD (WHEN ACCEPTED) */}
      {isAccepted && (
        <div className="bg-white rounded-[2rem] p-5 sm:p-6 border border-[#E5E9E1] shadow-xs space-y-4">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-[#1A2E1A] text-white flex items-center justify-center text-2xl font-bold shrink-0">
                👨‍🌾
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-base sm:text-lg font-extrabold text-[#1A2E1A]">
                    {currentOrder.assignedSellerName || 'Selvakumar (Farmer)'}
                  </h3>
                  <span className="px-2 py-0.5 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200 text-[10px] font-bold">
                    ★ 4.9 Verified Farmer
                  </span>
                </div>
                <p className="text-xs text-stone-500 mt-0.5">
                  Vehicle: Mahindra Mini Tractor (TN 38 BX 4412)
                </p>
                <p className="text-xs text-stone-600 flex items-center gap-1 mt-1">
                  <MapPin className="w-3.5 h-3.5 text-emerald-700" />
                  <span>{currentOrder.sellerLocation?.address || 'Sulur, Coimbatore'}</span>
                </p>
              </div>
            </div>

            {/* Direct Call Farmer Button */}
            <div className="flex items-center gap-2">
              <a
                href={`tel:${currentOrder.assignedSellerPhone || '9842155678'}`}
                className="px-5 py-3 rounded-2xl bg-[#1A2E1A] text-white font-extrabold text-xs flex items-center gap-2 hover:bg-black transition active:scale-95 shadow-xs cursor-pointer"
              >
                <Phone className="w-4 h-4 text-emerald-400" />
                <span>{t.contactSeller}</span>
              </a>
            </div>
          </div>

          {/* Delivery PIN Badge for Secure Handover */}
          <div className="bg-[#F9FAF8] border border-[#E5E9E1] p-4 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500 text-white flex items-center justify-center text-xl font-bold shrink-0">
                🔑
              </div>
              <div>
                <p className="text-xs font-bold text-[#1A2E1A]">
                  {t.shareDeliveryOtpWithFarmer}
                </p>
                <p className="text-[11px] text-stone-500">
                  {language === 'ta' ? 'பொருட்கள் வந்ததும் விவசாயியிடம் இந்த PIN கூறவும்' : 'Show this PIN to farmer to verify and complete delivery'}
                </p>
              </div>
            </div>

            <div className="bg-white border border-[#E5E9E1] px-4 py-1.5 rounded-xl text-center shadow-xs">
              <span className="text-[10px] text-stone-400 uppercase font-bold block">Delivery PIN</span>
              <span className="font-mono text-xl font-black text-[#1A2E1A] tracking-widest">
                {currentOrder.deliveryOtp}
              </span>
            </div>
          </div>

          {/* Demo Controls to Advance Tracking */}
          <div className="bg-[#F3F5F1] p-3.5 rounded-2xl border border-[#E5E9E1] text-xs">
            <span className="text-stone-500 font-bold block mb-2">
              ⚡ Quick Simulation Controls (SIH Demo):
            </span>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => advanceOrderStatus(currentOrder.id, 'SELLER_TRAVELLING')}
                className={`px-3 py-1.5 rounded-xl font-bold transition cursor-pointer ${
                  currentOrder.status === 'SELLER_TRAVELLING' ? 'bg-emerald-700 text-white' : 'bg-white border border-[#E5E9E1] text-stone-700 hover:bg-stone-100'
                }`}
              >
                1. 🚚 Set Travelling
              </button>
              <button
                onClick={() => advanceOrderStatus(currentOrder.id, 'ARRIVING')}
                className={`px-3 py-1.5 rounded-xl font-bold transition cursor-pointer ${
                  currentOrder.status === 'ARRIVING' ? 'bg-amber-500 text-stone-950' : 'bg-white border border-[#E5E9E1] text-stone-700 hover:bg-stone-100'
                }`}
              >
                2. 📍 Set Arrived Outside
              </button>
              <button
                onClick={() => advanceOrderStatus(currentOrder.id, 'DELIVERED')}
                className={`px-3 py-1.5 rounded-xl font-bold transition cursor-pointer ${
                  currentOrder.status === 'DELIVERED' ? 'bg-[#1A2E1A] text-white' : 'bg-white border border-[#E5E9E1] text-stone-700 hover:bg-stone-100'
                }`}
              >
                3. 🎉 Mark Delivered
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 5. ORDER SUMMARY LIST */}
      <div className="bg-white rounded-[2rem] p-5 border border-[#E5E9E1] shadow-xs space-y-3">
        <h3 className="text-sm font-extrabold text-[#1A2E1A]">
          {language === 'ta' ? 'ஆர்டர் செய்யப்பட்ட பொருட்கள்' : 'Order Produce Items'}
        </h3>
        <div className="divide-y divide-stone-100">
          {currentOrder.items.map(item => (
            <div key={item.productId} className="py-2.5 flex items-center justify-between text-xs">
              <div className="flex items-center gap-2.5">
                <span className="text-2xl">{item.imageEmoji}</span>
                <div>
                  <span className="font-bold text-[#1A2E1A] block">{item.productName}</span>
                  <span className="text-stone-500">{item.quantityKg} {item.unit} • ₹{item.pricePerKg}/{item.unit}</span>
                </div>
              </div>
              <span className="font-extrabold text-[#1A2E1A] text-sm">
                ₹{item.totalPrice}
              </span>
            </div>
          ))}
        </div>

        <div className="pt-2 border-t border-stone-200 flex items-center justify-between text-sm font-extrabold text-[#1A2E1A]">
          <span>{t.orderTotal}</span>
          <span>₹{currentOrder.totalAmount}</span>
        </div>
      </div>

    </div>
  );
};
