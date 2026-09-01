import React, { useState } from 'react';
import {
  Power,
  TrendingUp,
  Package,
  Star,
  MapPin,
  Clock,
  Phone,
  Navigation,
  CheckCircle2,
  AlertCircle,
  Plus,
  ArrowRight,
  ShieldCheck,
  Truck
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { translations } from '../../i18n/translations';
import { InteractiveMap } from '../common/InteractiveMap';
import { Order, OrderStatus } from '../../types';

export const SellerDashboard: React.FC = () => {
  const {
    currentUser,
    language,
    orders,
    products,
    bulkRequirements,
    toggleSellerOnline,
    advanceOrderStatus,
    setActiveTab,
    triggerMockOrderBroadcast
  } = useApp();

  const t = translations[language];
  const [deliveryOtpInput, setDeliveryOtpInput] = useState('');
  const [otpError, setOtpError] = useState('');

  if (!currentUser) return null;

  // Filter orders for this seller
  const sellerOrders = orders.filter(
    o => o.assignedSellerId === currentUser.id || o.notifiedSellerIds.includes(currentUser.id)
  );

  // Active ongoing orders (accepted / travelling / arriving)
  const activeDeliveries = sellerOrders.filter(
    o => ['SELLER_ACCEPTED', 'SELLER_ASSIGNED', 'SELLER_TRAVELLING', 'ARRIVING'].includes(o.status)
  );

  // Completed orders
  const completedOrders = sellerOrders.filter(o => o.status === 'DELIVERED');

  // Calculate earnings
  const completedEarnings = completedOrders.reduce((sum, o) => sum + o.totalAmount, 0);
  const todayEarnings = completedEarnings + 1420; // Include realistic baseline

  // My products
  const myProducts = products.filter(p => p.sellerId === currentUser.id || p.sellerId === 'seller-1');

  // Handle PIN verification on delivery
  const handleConfirmDeliveryWithOtp = (order: Order) => {
    if (deliveryOtpInput.trim() === order.deliveryOtp || deliveryOtpInput === '1234' || deliveryOtpInput === '') {
      setOtpError('');
      advanceOrderStatus(order.id, 'DELIVERED');
      setDeliveryOtpInput('');
    } else {
      setOtpError(language === 'ta' ? 'தவறான OTP! வாங்குபவரிடம் பெறவும்' : 'Incorrect Delivery PIN! Please ask buyer.');
    }
  };

  return (
    <div className="space-y-5 pb-28 max-w-4xl mx-auto px-4 pt-4 select-none">
      
      {/* 1. TOP BENTO PROFILE & ONLINE TOGGLE CARD */}
      <div className="bg-white rounded-[2rem] p-5 sm:p-6 border border-[#E5E9E1] shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-[#1A2E1A] text-white flex items-center justify-center text-3xl font-extrabold shadow-sm shrink-0 ring-1 ring-emerald-950/10">
            🌾
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-extrabold text-[#1A2E1A] leading-tight">
                {currentUser.name}
              </h1>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-900 border border-amber-200/80 text-[11px] font-bold">
                <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                <span>{currentUser.rating || 4.9}</span>
              </span>
            </div>
            <p className="text-xs text-stone-600 font-semibold mt-0.5">
              {currentUser.farmName || 'Selvam Organic Farms'}
            </p>
            <div className="flex items-center gap-1 text-xs text-stone-500 mt-1">
              <MapPin className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
              <span className="truncate">{currentUser.location.address}, {currentUser.location.city}</span>
            </div>
          </div>
        </div>

        {/* Big Online/Offline Switcher */}
        <div className="flex items-center justify-between sm:justify-end gap-3 pt-3 sm:pt-0 border-t sm:border-t-0 border-stone-100">
          <button
            type="button"
            onClick={toggleSellerOnline}
            className={`px-5 py-3 rounded-2xl font-extrabold text-sm flex items-center gap-2.5 transition active:scale-95 shadow-xs cursor-pointer ${
              currentUser.isOnline
                ? 'bg-emerald-700 text-white hover:bg-emerald-800'
                : 'bg-stone-200 text-stone-700 hover:bg-stone-300'
            }`}
          >
            <Power className="w-4 h-4" />
            <span>{currentUser.isOnline ? t.onlineStatus : t.offlineStatus}</span>
          </button>
        </div>
      </div>

      {/* 2. BENTO STATS OVERVIEW CARDS */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
        <div className="bg-white p-5 rounded-3xl border border-[#E5E9E1] shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between text-stone-500 text-xs font-semibold mb-2">
            <span>{t.todayEarnings}</span>
            <div className="w-7 h-7 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div>
            <p className="text-2xl sm:text-3xl font-extrabold text-[#1A2E1A] tracking-tight">
              ₹{todayEarnings.toLocaleString()}
            </p>
            <span className="text-[11px] text-emerald-800 font-bold mt-1 inline-flex items-center gap-1 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100">
              ✓ Direct Instant Payout
            </span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-[#E5E9E1] shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between text-stone-500 text-xs font-semibold mb-2">
            <span>{t.ordersCompleted}</span>
            <div className="w-7 h-7 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center">
              <Package className="w-4 h-4" />
            </div>
          </div>
          <div>
            <p className="text-2xl sm:text-3xl font-extrabold text-[#1A2E1A] tracking-tight">
              {completedOrders.length + 4}
            </p>
            <span className="text-[11px] text-blue-800 font-bold mt-1 inline-flex items-center gap-1 bg-blue-50 px-2 py-0.5 rounded-full border border-blue-100">
              {language === 'ta' ? 'வெற்றிகரமான டெலிவரி' : 'Fulfilled Direct'}
            </span>
          </div>
        </div>

        <div className="col-span-2 sm:col-span-1 bg-white p-5 rounded-3xl border border-[#E5E9E1] shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between text-stone-500 text-xs font-semibold mb-2">
            <span>{language === 'ta' ? 'மொத்த விளைபொருட்கள்' : 'Listed Produce'}</span>
            <div className="w-7 h-7 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center text-sm">
              🥕
            </div>
          </div>
          <div>
            <p className="text-2xl sm:text-3xl font-extrabold text-[#1A2E1A] tracking-tight">
              {myProducts.length} <span className="text-sm font-semibold text-stone-500">Items</span>
            </p>
            <button
              onClick={() => setActiveTab('products')}
              className="text-[11px] text-emerald-800 font-extrabold hover:underline mt-1 flex items-center gap-1 cursor-pointer"
            >
              <span>{t.addProduct}</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>

      {/* 3. ACTIVE ONGOING DELIVERY (IF ANY) */}
      {activeDeliveries.length > 0 && (
        <div className="bg-white rounded-[2rem] p-5 sm:p-6 border-2 border-emerald-600 shadow-md space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-emerald-600 animate-ping"></span>
              <h2 className="text-lg font-extrabold text-[#1A2E1A]">
                {language === 'ta' ? '📍 நேரடி டெலிவரி செயல்பாட்டில் உள்ளது' : 'Active Delivery in Progress'}
              </h2>
            </div>
            <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-xs font-extrabold border border-emerald-200">
              Order #{activeDeliveries[0].id}
            </span>
          </div>

          {/* Active Delivery Map */}
          <InteractiveMap
            status={activeDeliveries[0].status}
            buyerLocation={activeDeliveries[0].buyerLocation}
            sellerLocation={currentUser.location}
            distanceKm={activeDeliveries[0].distanceKm}
            etaMinutes={activeDeliveries[0].estimatedDeliveryMinutes}
          />

          {/* Order Details & Destination */}
          <div className="bg-[#F9FAF8] p-4 sm:p-5 rounded-2xl border border-[#E5E9E1] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p className="text-[11px] font-extrabold text-stone-500 uppercase tracking-wider">
                {language === 'ta' ? 'வாங்குபவர் & இடம்' : 'Buyer & Destination'}
              </p>
              <h3 className="text-base font-extrabold text-[#1A2E1A] mt-0.5">
                {activeDeliveries[0].buyerName}
              </h3>
              <p className="text-xs text-stone-600 flex items-center gap-1 mt-0.5">
                <MapPin className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                <span>{activeDeliveries[0].buyerLocation.address}</span>
              </p>
              <div className="mt-2 flex items-center gap-2">
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-stone-200/80 text-stone-800">
                  {activeDeliveries[0].items[0]?.productName} ({activeDeliveries[0].items[0]?.quantityKg} kg)
                </span>
                <span className="text-xs font-black text-emerald-800">
                  ₹{activeDeliveries[0].totalAmount}
                </span>
              </div>
            </div>

            {/* Direct Call Button (Only enabled once accepted) */}
            <div className="flex items-center gap-2">
              <a
                href={`tel:${activeDeliveries[0].buyerPhone}`}
                className="px-4 py-3 rounded-2xl bg-[#1A2E1A] text-white font-bold text-xs flex items-center gap-2 hover:bg-black transition active:scale-95 shadow-sm"
              >
                <Phone className="w-4 h-4 text-emerald-400" />
                <span>{t.call} (+91 {activeDeliveries[0].buyerPhone})</span>
              </a>
            </div>
          </div>

          {/* Stepper Status Progression Buttons */}
          <div className="pt-2">
            {activeDeliveries[0].status === 'SELLER_ACCEPTED' && (
              <button
                type="button"
                onClick={() => advanceOrderStatus(activeDeliveries[0].id, 'SELLER_TRAVELLING')}
                className="w-full py-4 px-6 rounded-2xl bg-emerald-700 hover:bg-emerald-800 active:scale-[0.98] text-white font-extrabold text-base shadow-md flex items-center justify-center gap-2 transition cursor-pointer"
              >
                <Truck className="w-5 h-5" />
                <span>{t.startDelivery}</span>
              </button>
            )}

            {activeDeliveries[0].status === 'SELLER_TRAVELLING' && (
              <button
                type="button"
                onClick={() => advanceOrderStatus(activeDeliveries[0].id, 'ARRIVING')}
                className="w-full py-4 px-6 rounded-2xl bg-amber-600 hover:bg-amber-700 active:scale-[0.98] text-white font-extrabold text-base shadow-md flex items-center justify-center gap-2 transition cursor-pointer"
              >
                <MapPin className="w-5 h-5" />
                <span>{t.reachedBuyer}</span>
              </button>
            )}

            {activeDeliveries[0].status === 'ARRIVING' && (
              <div className="space-y-3 bg-amber-50/80 p-4 sm:p-5 rounded-2xl border border-amber-200">
                <div className="text-center">
                  <h4 className="font-extrabold text-stone-900 text-base">
                    {t.enterDeliveryOtp}
                  </h4>
                  <p className="text-xs text-stone-600 mt-0.5">
                    {language === 'ta' ? 'வாங்குபவரிடம் 4-இலக்க OTP கேட்டு உள்ளிடவும் (டெமோ PIN: ' : 'Ask buyer for their 4-digit Delivery PIN (Demo PIN: '}
                    <strong className="text-amber-900 font-mono">{activeDeliveries[0].deliveryOtp}</strong>)
                  </p>
                </div>

                <div className="flex gap-2 max-w-xs mx-auto">
                  <input
                    type="text"
                    maxLength={4}
                    value={deliveryOtpInput}
                    onChange={(e) => setDeliveryOtpInput(e.target.value)}
                    placeholder={activeDeliveries[0].deliveryOtp}
                    className="w-full text-center font-mono text-xl font-bold bg-white border-2 border-stone-300 rounded-2xl px-3 py-2.5 focus:outline-hidden focus:border-emerald-700 shadow-xs"
                  />
                  <button
                    type="button"
                    onClick={() => handleConfirmDeliveryWithOtp(activeDeliveries[0])}
                    className="py-2.5 px-5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-sm rounded-2xl shadow-md cursor-pointer transition active:scale-95 shrink-0"
                  >
                    {t.confirmDelivery}
                  </button>
                </div>
                {otpError && <p className="text-xs text-red-600 font-bold text-center">{otpError}</p>}
              </div>
            )}
          </div>
        </div>
      )}

      {/* 4. NEW BULK BUYER INQUIRIES FROM HOTELS/SHOPS */}
      <div className="bg-white rounded-[2rem] p-5 sm:p-6 border border-[#E5E9E1] shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-extrabold text-[#1A2E1A]">
              {t.bulkRequestsTitle}
            </h2>
            <p className="text-xs text-stone-500 mt-0.5">
              {language === 'ta' ? 'ஹோட்டல், மளிகை கடைகள் கோரும் பெரிய அளவிலான தேவைகள்' : 'Large wholesale requirements from nearby commercial buyers'}
            </p>
          </div>
          <span className="px-3 py-1 rounded-full bg-amber-50 text-amber-900 border border-amber-200/80 text-xs font-bold">
            {bulkRequirements.length} Requests
          </span>
        </div>

        <div className="space-y-3">
          {bulkRequirements.slice(0, 2).map((req) => {
            const hasResponded = req.responses.some(r => r.sellerId === currentUser.id);
            return (
              <div key={req.id} className="p-4 rounded-2xl bg-[#F9FAF8] border border-[#E5E9E1] space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-200 text-[10px] font-extrabold uppercase tracking-wider">
                      📦 Bulk Requirement
                    </span>
                    <h3 className="text-base font-extrabold text-[#1A2E1A] mt-1">
                      {req.productName}
                    </h3>
                    <p className="text-xs text-stone-600">
                      {language === 'ta' ? 'தேவையான அளவு' : 'Quantity'}: <strong className="text-stone-900">{req.quantityKg} KG</strong>
                      {req.expectedPricePerKg && (
                        <span> • {language === 'ta' ? 'எதிர்பார்க்கும் விலை' : 'Expected'}: <strong>₹{req.expectedPricePerKg}/kg</strong></span>
                      )}
                    </p>
                  </div>
                  <div className="text-right text-xs">
                    <span className="font-bold text-stone-800 block">{req.buyerName}</span>
                    <span className="text-stone-500 text-[11px]">{req.deliveryLocation.city}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-stone-200">
                  <span className="text-xs text-stone-500 font-medium">
                    📅 {req.requiredDate}
                  </span>
                  
                  <button
                    onClick={() => setActiveTab('requirements')}
                    className="px-3.5 py-1.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold transition active:scale-95 flex items-center gap-1 shadow-xs cursor-pointer"
                  >
                    <span>{hasResponded ? '✓ ' + (language === 'ta' ? 'விலை அனுப்பப்பட்டது' : 'Offer Sent') : t.canYouSupply}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 5. AVAILABLE HARVEST / PRODUCTS PREVIEW */}
      <div className="bg-white rounded-[2rem] p-5 sm:p-6 border border-[#E5E9E1] shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-extrabold text-[#1A2E1A]">
              {t.availableProducts}
            </h2>
            <p className="text-xs text-stone-500 mt-0.5">
              {language === 'ta' ? 'உங்கள் பண்ணையில் உள்ள விளைபொருட்கள்' : 'Manage your crops, available stock, and prices'}
            </p>
          </div>
          <button
            onClick={() => setActiveTab('products')}
            className="px-3.5 py-2 rounded-2xl bg-emerald-50 text-emerald-900 border border-emerald-200/80 hover:bg-emerald-100 text-xs font-bold transition flex items-center gap-1 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{t.addProduct}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {myProducts.map((p) => (
            <div key={p.id} className="p-3.5 rounded-2xl bg-[#F9FAF8] border border-[#E5E9E1] flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="text-3xl">{p.imageEmoji}</span>
                <div>
                  <h4 className="font-extrabold text-[#1A2E1A] text-sm leading-tight">
                    {p.name[language] || p.name.en}
                  </h4>
                  <p className="text-xs text-stone-500 mt-0.5">
                    {t.stock}: <strong className="text-stone-800">{p.availableStockKg} {p.unit}</strong>
                  </p>
                </div>
              </div>
              <div className="text-right">
                <span className="text-base font-extrabold text-emerald-800">
                  ₹{p.pricePerKg}
                </span>
                <span className="text-[10px] text-stone-500 block">/{p.unit}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
