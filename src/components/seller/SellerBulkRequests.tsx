import React, { useState } from 'react';
import { Package, MapPin, Check, X, Phone, ShieldCheck, Sparkles, Send, Clock } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { translations } from '../../i18n/translations';
import { BulkRequirement } from '../../types';

export const SellerBulkRequests: React.FC = () => {
  const { language, bulkRequirements, sellerRespondToBulk, currentUser } = useApp();
  const t = translations[language];

  const [activeReqId, setActiveReqId] = useState<string | null>(null);
  const [offeredPrice, setOfferedPrice] = useState<number>(32);
  const [supplyQty, setSupplyQty] = useState<number>(500);
  const [notes, setNotes] = useState<string>('Ready stock in godown. Fresh harvest quality.');

  if (!currentUser) return null;

  const handleOpenOfferModal = (req: BulkRequirement) => {
    setActiveReqId(req.id);
    setOfferedPrice(req.expectedPricePerKg || 32);
    setSupplyQty(req.quantityKg);
  };

  const handleSubmitOffer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeReqId) return;

    sellerRespondToBulk(activeReqId, offeredPrice, supplyQty, notes);
    setActiveReqId(null);
  };

  return (
    <div className="space-y-6 pb-24 max-w-4xl mx-auto px-4 pt-4 select-none">
      {/* Header */}
      <div>
        <h1 className="text-xl sm:text-2xl font-extrabold text-[#1A2E1A]">
          {t.bulkRequestsTitle}
        </h1>
        <p className="text-xs text-stone-500 mt-0.5">
          {language === 'ta' ? 'ஹோட்டல், மளிகை கடைகள் கோரும் பெரிய அளவிலான மொத்த கொள்முதல் தேவைகள்' : 'Supply high-volume crop requirements directly to wholesale buyers & hotels'}
        </p>
      </div>

      {/* Requests List */}
      <div className="space-y-4">
        {bulkRequirements.map((req) => {
          const myResponse = req.responses.find(r => r.sellerId === currentUser.id);
          const isDealAcceptedWithMe = req.status === 'DEAL_ACCEPTED' && req.acceptedSellerId === currentUser.id;

          return (
            <div
              key={req.id}
              className={`bg-white rounded-3xl p-5 sm:p-6 border transition shadow-xs ${
                isDealAcceptedWithMe ? 'border-2 border-emerald-600 bg-emerald-50/20' : 'border-[#E5E9E1]'
              }`}
            >
              {/* Top Meta */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-stone-100">
                <div className="flex items-center gap-2.5">
                  <span className="w-9 h-9 rounded-2xl bg-[#F9FAF8] text-[#1A2E1A] border border-[#E5E9E1] flex items-center justify-center font-bold text-sm">
                    📦
                  </span>
                  <div>
                    <h3 className="font-extrabold text-[#1A2E1A] text-base leading-tight">
                      {req.productName}
                    </h3>
                    <p className="text-xs text-stone-500">
                      Req ID: #{req.id} • {req.buyerBusinessName || req.buyerName}
                    </p>
                  </div>
                </div>

                {isDealAcceptedWithMe ? (
                  <span className="px-3 py-1 rounded-full bg-emerald-700 text-white text-xs font-extrabold flex items-center gap-1 shadow-xs">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{t.dealAccepted}</span>
                  </span>
                ) : myResponse ? (
                  <span className="px-2.5 py-1 rounded-full bg-blue-50 text-blue-800 text-xs font-bold border border-blue-200">
                    ✓ Offer Sent (₹{myResponse.offeredPricePerKg}/kg)
                  </span>
                ) : (
                  <span className="px-2.5 py-1 rounded-full bg-amber-50 text-amber-900 text-xs font-bold border border-amber-200">
                    🔔 Open for Bidding
                  </span>
                )}
              </div>

              {/* Requirement Details Bento Sub-grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 py-4 text-xs">
                <div className="bg-[#F9FAF8] p-3 rounded-2xl border border-[#E5E9E1]">
                  <span className="text-stone-500 font-semibold block">{language === 'ta' ? 'தேவையான அளவு' : 'Required Quantity'}</span>
                  <span className="text-sm font-extrabold text-[#1A2E1A] mt-0.5 block">{req.quantityKg} KG</span>
                </div>

                <div className="bg-[#F9FAF8] p-3 rounded-2xl border border-[#E5E9E1]">
                  <span className="text-stone-500 font-semibold block">{language === 'ta' ? 'எதிர்பார்க்கும் விலை' : 'Expected Price'}</span>
                  <span className="text-sm font-extrabold text-emerald-800 mt-0.5 block">
                    {req.expectedPricePerKg ? `₹${req.expectedPricePerKg}/kg` : 'Negotiable'}
                  </span>
                </div>

                <div className="bg-[#F9FAF8] p-3 rounded-2xl border border-[#E5E9E1]">
                  <span className="text-stone-500 font-semibold block">{language === 'ta' ? 'டெலிவரி இடம்' : 'Location'}</span>
                  <span className="text-xs font-bold text-stone-800 mt-0.5 block truncate">{req.deliveryLocation.city}</span>
                </div>

                <div className="bg-[#F9FAF8] p-3 rounded-2xl border border-[#E5E9E1]">
                  <span className="text-stone-500 font-semibold block">{language === 'ta' ? 'தேவையான நாள்' : 'Required Date'}</span>
                  <span className="text-xs font-bold text-stone-800 mt-0.5 block truncate">{req.requiredDate}</span>
                </div>
              </div>

              {/* Additional Quality Requirements */}
              {req.additionalRequirements && (
                <div className="bg-[#F9FAF8] p-3.5 rounded-2xl text-xs text-stone-700 border border-[#E5E9E1] mb-4">
                  <span className="font-bold text-[#1A2E1A] block mb-0.5">
                    {language === 'ta' ? 'வாங்குபவர் குறிப்பு / தரம்:' : 'Quality / Packaging Notes:'}
                  </span>
                  {req.additionalRequirements}
                </div>
              )}

              {/* DEAL ACCEPTED: REVEAL SECURE BUYER PHONE NUMBER */}
              {isDealAcceptedWithMe ? (
                <div className="bg-[#1A2E1A] text-white p-4 sm:p-5 rounded-2xl space-y-2.5 shadow-sm border border-emerald-950">
                  <div className="flex items-center gap-2 font-bold text-sm">
                    <ShieldCheck className="w-5 h-5 text-emerald-400" />
                    <span>{language === 'ta' ? 'ஒப்பந்தம் உறுதி செய்யப்பட்டது! வாங்குபவர் தொடர்பு எண்:' : 'Deal Confirmed! Direct Buyer Contact:'}</span>
                  </div>
                  <p className="text-xs text-stone-300 leading-relaxed">
                    {t.phoneRevealedNote}
                  </p>
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/10">
                    <div className="font-mono text-base font-extrabold bg-white/10 px-3 py-1.5 rounded-xl">
                      📞 +91 {req.buyerPhone}
                    </div>
                    <a
                      href={`tel:${req.buyerPhone}`}
                      className="px-5 py-2.5 rounded-xl bg-white text-[#1A2E1A] font-extrabold text-xs shadow-xs hover:bg-stone-100 transition active:scale-95 flex items-center gap-1.5 cursor-pointer"
                    >
                      <Phone className="w-4 h-4 text-emerald-700" />
                      <span>{t.contactBuyer}</span>
                    </a>
                  </div>
                </div>
              ) : (
                /* PRIVACY LOCKED PHONE & ACTION BUTTONS */
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-stone-100">
                  <div className="flex items-center gap-2 text-xs text-stone-500">
                    <span className="px-2 py-0.5 rounded-lg bg-[#F9FAF8] font-mono text-[11px] text-stone-600 font-bold border border-[#E5E9E1]">
                      📞 +91 98*** ***65
                    </span>
                    <span className="text-[11px] text-stone-400">({t.phoneHiddenNote})</span>
                  </div>

                  <div>
                    {!myResponse ? (
                      <button
                        type="button"
                        onClick={() => handleOpenOfferModal(req)}
                        className="w-full sm:w-auto px-5 py-2.5 rounded-2xl bg-emerald-700 hover:bg-emerald-800 active:scale-95 text-white font-extrabold text-xs shadow-xs flex items-center justify-center gap-1.5 transition cursor-pointer"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>{t.yesICanSupply}</span>
                      </button>
                    ) : (
                      <span className="text-xs font-bold text-emerald-700 flex items-center gap-1">
                        <Check className="w-4 h-4 text-emerald-600" />
                        <span>{language === 'ta' ? 'உங்கள் விலை சமர்ப்பிக்கப்பட்டது' : 'Quotation Submitted'}</span>
                      </span>
                    )}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* SUBMIT SUPPLY OFFER MODAL */}
      {activeReqId && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-[2rem] max-w-md w-full p-6 shadow-2xl border border-[#E5E9E1] animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between pb-3 border-b border-stone-100">
              <h2 className="text-lg font-extrabold text-[#1A2E1A]">
                {t.canYouSupply}
              </h2>
              <button
                onClick={() => setActiveReqId(null)}
                className="p-2 rounded-2xl text-stone-400 hover:text-stone-700 hover:bg-stone-50 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmitOffer} className="space-y-3.5 mt-4">
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">
                  {t.offeredPrice}
                </label>
                <input
                  type="number"
                  min={1}
                  required
                  value={offeredPrice}
                  onChange={e => setOfferedPrice(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E9E1] bg-[#F9FAF8] text-sm font-bold focus:outline-hidden focus:border-emerald-700 focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">
                  {t.supplyQty}
                </label>
                <input
                  type="number"
                  min={10}
                  required
                  value={supplyQty}
                  onChange={e => setSupplyQty(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E9E1] bg-[#F9FAF8] text-sm font-bold focus:outline-hidden focus:border-emerald-700 focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">
                  Delivery Notes / Quality Assurance
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={e => setNotes(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-[#E5E9E1] bg-[#F9FAF8] text-xs focus:outline-hidden focus:border-emerald-700 focus:bg-white"
                />
              </div>

              <div className="pt-2 flex gap-2">
                <button
                  type="button"
                  onClick={() => setActiveReqId(null)}
                  className="w-1/2 py-3 rounded-2xl border border-[#E5E9E1] text-stone-700 text-xs font-bold hover:bg-stone-50 cursor-pointer"
                >
                  {t.cancel}
                </button>
                <button
                  type="submit"
                  className="w-1/2 py-3 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold shadow-xs flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Check className="w-4 h-4" />
                  <span>{t.submitOffer}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
