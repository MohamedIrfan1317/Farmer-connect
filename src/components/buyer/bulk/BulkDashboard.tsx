import React, { useState } from 'react';
import { Plus, Send, Check, ShieldCheck, MapPin, Sparkles, Phone, Star, ArrowRight, UserCheck, X } from 'lucide-react';
import { useApp } from '../../../context/AppContext';
import { translations } from '../../../i18n/translations';
import { BulkRequirement, SellerResponse } from '../../../types';

export const BulkDashboard: React.FC = () => {
  const {
    language,
    bulkRequirements,
    createBulkRequirement,
    buyerAcceptBulkDeal,
    currentUser
  } = useApp();

  const t = translations[language];

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [productName, setProductName] = useState('Paddy / Raw Rice (Ponni)');
  const [quantityKg, setQuantityKg] = useState<number>(500);
  const [expectedPrice, setExpectedPrice] = useState<number>(25);
  const [requiredDate, setRequiredDate] = useState('Tomorrow Morning (7:00 AM)');
  const [locationCity, setLocationCity] = useState(currentUser?.location.city || 'Coimbatore');
  const [locationAddress, setLocationAddress] = useState(
    currentUser?.location.address || 'RS Puram, Coimbatore'
  );
  const [additionalNotes, setAdditionalNotes] = useState(
    'Grade A quality, sorted grains, moisture < 12%, 50kg gunny bag packing.'
  );

  const handleSubmitRequirement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!productName || quantityKg <= 0) return;

    createBulkRequirement({
      productName,
      quantityKg,
      expectedPricePerKg: expectedPrice || undefined,
      deliveryLocation: {
        lat: 11.0065,
        lng: 76.9530,
        address: locationAddress,
        city: locationCity,
        district: 'Coimbatore',
        state: 'Tamil Nadu'
      },
      requiredDate,
      additionalRequirements: additionalNotes
    });

    setShowCreateModal(false);
  };

  return (
    <div className="space-y-6 pb-28 max-w-4xl mx-auto px-4 pt-4 select-none">
      
      {/* 1. TOP BENTO HEADER */}
      <div className="bg-[#1A2E1A] text-white rounded-[2rem] p-5 sm:p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-emerald-950/20">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[11px] font-extrabold mb-2 border border-amber-500/30">
            📦 {t.bulkBuyerTitle}
          </span>
          <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-white">
            {language === 'ta' ? 'வணிக மொத்த கொள்முதல் தளம்' : 'Direct Wholesale & Bulk Farm Supply'}
          </h1>
          <p className="text-xs text-stone-300 mt-1 max-w-lg leading-relaxed">
            {language === 'ta'
              ? 'ஹோட்டல், உணவகம், மொத்த வியாபாரிகளுக்கான நேரடி விவசாய ஒப்பந்தங்கள்'
              : 'Post high-volume requirements. Receive direct price bids from verified nearby farmers.'}
          </p>
        </div>

        <button
          onClick={() => setShowCreateModal(true)}
          className="px-5 py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-extrabold text-xs sm:text-sm shadow-md transition active:scale-95 flex items-center justify-center gap-2 shrink-0 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>{t.createBulkReq}</span>
        </button>
      </div>

      {/* 2. ACTIVE REQUIREMENTS & INTERESTED FARMERS */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base sm:text-lg font-extrabold text-[#1A2E1A]">
            {language === 'ta' ? 'என் மொத்த கொள்முதல் தேவைகள்' : 'My Bulk Requirements & Farmer Bids'}
          </h2>
          <span className="text-xs text-stone-500 font-semibold px-2.5 py-1 bg-white rounded-full border border-[#E5E9E1]">
            {bulkRequirements.length} Active Posts
          </span>
        </div>

        {bulkRequirements.map(req => {
          const isDealAccepted = req.status === 'DEAL_ACCEPTED';
          const acceptedResponse = req.responses.find(r => r.sellerId === req.acceptedSellerId);

          return (
            <div
              key={req.id}
              className={`bg-white rounded-3xl p-5 sm:p-6 border transition shadow-xs space-y-4 ${
                isDealAccepted ? 'border-2 border-emerald-600' : 'border-[#E5E9E1]'
              }`}
            >
              {/* Requirement Header */}
              <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-stone-100">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-[#F9FAF8] text-[#1A2E1A] border border-[#E5E9E1] flex items-center justify-center text-2xl shrink-0">
                    📦
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-amber-800 bg-amber-50 px-2.5 py-0.5 rounded-lg border border-amber-200">
                      Req #{req.id}
                    </span>
                    <h3 className="font-extrabold text-[#1A2E1A] text-lg leading-tight mt-1">
                      {req.productName}
                    </h3>
                    <p className="text-xs text-stone-500 mt-0.5">
                      {req.deliveryLocation.address} • Required: <strong>{req.requiredDate}</strong>
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-xl font-extrabold text-[#1A2E1A] block">
                    {req.quantityKg} KG
                  </span>
                  <span className="text-xs text-emerald-800 font-bold">
                    {req.expectedPricePerKg ? `Target: ₹${req.expectedPricePerKg}/kg` : 'Negotiable'}
                  </span>
                </div>
              </div>

              {/* Requirement Notes */}
              {req.additionalRequirements && (
                <p className="text-xs text-stone-600 bg-[#F9FAF8] p-3.5 rounded-2xl border border-[#E5E9E1]">
                  <strong className="text-[#1A2E1A]">Notes:</strong> {req.additionalRequirements}
                </p>
              )}

              {/* SECTION: INTERESTED FARMERS RESPONSES */}
              <div className="space-y-3 pt-2">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-extrabold text-stone-800 uppercase tracking-wider flex items-center gap-1.5">
                    <span>🌾</span>
                    <span>{t.interestedFarmers} ({req.responses.length})</span>
                  </h4>
                  {req.responses.length > 0 && !isDealAccepted && (
                    <span className="text-[11px] text-amber-800 font-bold hidden sm:inline">
                      Select a farmer to accept deal & unlock phone contact
                    </span>
                  )}
                </div>

                {req.responses.length === 0 ? (
                  <div className="p-5 rounded-2xl bg-[#F9FAF8] border border-[#E5E9E1] text-center text-xs text-stone-700 space-y-1">
                    <p className="font-bold text-[#1A2E1A]">{t.bulkBroadcastSent}</p>
                    <p className="text-stone-500">
                      {language === 'ta' ? 'அருகிலுள்ள விவசாயிகள் தங்கள் விலை திட்டத்தை விரைவில் சமர்ப்பிப்பார்கள்.' : 'Nearby farmers in Coimbatore & Pollachi have been notified.'}
                    </p>
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    {req.responses.map(resp => {
                      const isThisAccepted = isDealAccepted && req.acceptedSellerId === resp.sellerId;

                      return (
                        <div
                          key={resp.id}
                          className={`p-4 rounded-2xl border transition ${
                            isThisAccepted
                              ? 'bg-emerald-50/70 border-2 border-emerald-600'
                              : 'bg-[#F9FAF8] border-[#E5E9E1] hover:border-emerald-300'
                          }`}
                        >
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            <div className="flex items-center gap-3">
                              <div className="w-11 h-11 rounded-2xl bg-[#1A2E1A] text-white flex items-center justify-center text-xl font-bold shrink-0">
                                👨‍🌾
                              </div>
                              <div>
                                <div className="flex items-center gap-2">
                                  <h5 className="font-extrabold text-[#1A2E1A] text-sm">
                                    {resp.sellerName}
                                  </h5>
                                  <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 bg-amber-100 text-amber-800 text-[10px] font-bold rounded-lg">
                                    <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                                    {resp.sellerRating}
                                  </span>
                                </div>
                                <p className="text-xs text-stone-500 font-medium">
                                  {resp.sellerFarmName || 'Organic Farm'} • {resp.distanceKm} km away ({resp.sellerLocation.city})
                                </p>
                                <p className="text-xs text-stone-600 mt-0.5">
                                  Supply: <strong>{resp.availableQuantityKg} KG</strong> @ <strong className="text-emerald-800 text-sm">₹{resp.offeredPricePerKg}/kg</strong>
                                </p>
                              </div>
                            </div>

                            {/* Deal Acceptance Action / Phone Revelation */}
                            <div>
                              {isThisAccepted ? (
                                <div className="space-y-2">
                                  <span className="inline-flex items-center gap-1 px-3 py-1 bg-emerald-700 text-white text-xs font-bold rounded-full">
                                    <Check className="w-3.5 h-3.5" />
                                    <span>{t.dealAccepted}</span>
                                  </span>
                                  <div className="flex items-center gap-2 text-xs">
                                    <a
                                      href={`tel:${resp.sellerPhone}`}
                                      className="px-4 py-2 rounded-xl bg-[#1A2E1A] text-white font-bold flex items-center gap-1.5 hover:bg-black transition cursor-pointer"
                                    >
                                      <Phone className="w-3.5 h-3.5 text-emerald-400" />
                                      <span>Call Farmer: +91 {resp.sellerPhone}</span>
                                    </a>
                                  </div>
                                </div>
                              ) : !isDealAccepted ? (
                                <button
                                  type="button"
                                  onClick={() => buyerAcceptBulkDeal(req.id, resp.id)}
                                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold text-xs shadow-xs transition active:scale-95 flex items-center justify-center gap-1.5 cursor-pointer"
                                >
                                  <span>{t.acceptDeal}</span>
                                  <ArrowRight className="w-4 h-4" />
                                </button>
                              ) : (
                                <span className="text-xs text-stone-400 font-medium">
                                  Not selected for this order
                                </span>
                              )}
                            </div>
                          </div>

                          {/* Farmer's note */}
                          {resp.notes && (
                            <p className="text-[11px] text-stone-500 italic mt-2 pt-2 border-t border-stone-200/60">
                              &quot;{resp.notes}&quot;
                            </p>
                          )}

                          {/* Privacy Note when deal is NOT accepted */}
                          {!isThisAccepted && (
                            <div className="mt-2 text-[11px] text-stone-400 flex items-center gap-1 font-mono">
                              <span>🔒 Farmer Phone: +91 98*** ***78 ({t.phoneHiddenNote})</span>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* 3. CREATE BULK REQUIREMENT MODAL */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-[2rem] max-w-lg w-full p-6 shadow-2xl border border-[#E5E9E1] max-h-[90vh] overflow-y-auto space-y-4 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between pb-3 border-b border-stone-100">
              <div className="flex items-center gap-2">
                <span className="text-2xl">📦</span>
                <h2 className="text-lg font-extrabold text-[#1A2E1A]">
                  {t.createBulkReq}
                </h2>
              </div>
              <button
                onClick={() => setShowCreateModal(false)}
                className="p-2 rounded-2xl text-stone-400 hover:text-stone-700 hover:bg-stone-50 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmitRequirement} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">
                  {t.productName}
                </label>
                <input
                  type="text"
                  required
                  value={productName}
                  onChange={e => setProductName(e.target.value)}
                  placeholder="e.g. Ponni Paddy, Tomato, Onion, Wheat"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E9E1] bg-[#F9FAF8] text-sm font-semibold focus:outline-hidden focus:border-emerald-700 focus:bg-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    {t.quantityKg}
                  </label>
                  <input
                    type="number"
                    min={10}
                    required
                    value={quantityKg}
                    onChange={e => setQuantityKg(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E9E1] bg-[#F9FAF8] text-sm font-bold focus:outline-hidden focus:border-emerald-700 focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    {t.expectedPrice}
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={expectedPrice}
                    onChange={e => setExpectedPrice(Number(e.target.value))}
                    placeholder="e.g. 25"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E9E1] bg-[#F9FAF8] text-sm font-bold focus:outline-hidden focus:border-emerald-700 focus:bg-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    Delivery City / Town
                  </label>
                  <input
                    type="text"
                    required
                    value={locationCity}
                    onChange={e => setLocationCity(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E9E1] bg-[#F9FAF8] text-xs font-semibold focus:outline-hidden focus:border-emerald-700 focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    {t.requiredDate}
                  </label>
                  <input
                    type="text"
                    required
                    value={requiredDate}
                    onChange={e => setRequiredDate(e.target.value)}
                    placeholder="e.g. Tomorrow (7 AM)"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E9E1] bg-[#F9FAF8] text-xs font-semibold focus:outline-hidden focus:border-emerald-700 focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">
                  Delivery Address / Landmark
                </label>
                <input
                  type="text"
                  required
                  value={locationAddress}
                  onChange={e => setLocationAddress(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E9E1] bg-[#F9FAF8] text-xs font-semibold focus:outline-hidden focus:border-emerald-700 focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">
                  {t.additionalNotes}
                </label>
                <textarea
                  rows={2}
                  value={additionalNotes}
                  onChange={e => setAdditionalNotes(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-[#E5E9E1] bg-[#F9FAF8] text-xs focus:outline-hidden focus:border-emerald-700 focus:bg-white"
                />
              </div>

              <div className="pt-2 flex gap-2">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="w-1/2 py-3 rounded-2xl border border-[#E5E9E1] text-stone-700 text-xs font-bold hover:bg-stone-50 cursor-pointer"
                >
                  {t.cancel}
                </button>
                <button
                  type="submit"
                  className="w-1/2 py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 text-stone-950 text-xs font-extrabold shadow-xs flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>{t.sendRequirement}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
