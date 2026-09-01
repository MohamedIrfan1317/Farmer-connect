import React, { useState } from 'react';
import { Plus, Edit2, Check, Package, Sparkles, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { translations } from '../../i18n/translations';
import { ProductItem } from '../../types';

export const SellerProducts: React.FC = () => {
  const { language, products, addProduct, currentUser } = useApp();
  const t = translations[language];

  const [showAddModal, setShowAddModal] = useState(false);
  const [nameEn, setNameEn] = useState('');
  const [nameTa, setNameTa] = useState('');
  const [category, setCategory] = useState<'grain' | 'vegetable' | 'fruit' | 'spice' | 'dairy'>('vegetable');
  const [pricePerKg, setPricePerKg] = useState(30);
  const [availableStockKg, setAvailableStockKg] = useState(200);
  const [emoji, setEmoji] = useState('🍅');
  const [freshness, setFreshness] = useState<'fresh_harvest' | 'organic' | 'standard'>('fresh_harvest');

  const myProducts = products.filter(p => p.sellerId === currentUser?.id || p.sellerId === 'seller-1');

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nameEn) return;

    addProduct({
      name: {
        en: nameEn,
        ta: nameTa || nameEn,
        hi: nameEn
      },
      category,
      pricePerKg: Number(pricePerKg),
      minQuantityKg: 1,
      availableStockKg: Number(availableStockKg),
      unit: 'kg',
      imageEmoji: emoji,
      freshness,
      description: 'Direct harvest from our farmland.'
    });

    setNameEn('');
    setNameTa('');
    setShowAddModal(false);
  };

  return (
    <div className="space-y-6 pb-24 max-w-4xl mx-auto px-4 pt-4 select-none">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-[#1A2E1A]">
            {t.availableProducts}
          </h1>
          <p className="text-xs text-stone-500 mt-0.5">
            {language === 'ta' ? 'உங்கள் நிலத்து விளைபொருட்களின் இருப்பு மற்றும் விலையை நிர்வகிக்கவும்' : 'Manage your harvested produce and prices'}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowAddModal(true)}
          className="px-4 py-2.5 rounded-2xl bg-emerald-700 hover:bg-emerald-800 active:scale-95 text-white text-xs font-extrabold transition flex items-center gap-1.5 shadow-xs cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>{t.addProduct}</span>
        </button>
      </div>

      {/* Product Cards Bento Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {myProducts.map(p => (
          <div key={p.id} className="bg-white rounded-3xl p-5 border border-[#E5E9E1] shadow-xs flex flex-col justify-between gap-4 transition hover:border-emerald-300">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3.5">
                <div className="w-14 h-14 rounded-2xl bg-[#F9FAF8] text-[#1A2E1A] flex items-center justify-center text-3xl border border-[#E5E9E1] shrink-0">
                  {p.imageEmoji}
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                      {p.category}
                    </span>
                    {p.freshness === 'organic' && (
                      <span className="px-1.5 py-0.2 rounded-md bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                        Organic
                      </span>
                    )}
                  </div>
                  <h3 className="text-base font-extrabold text-[#1A2E1A] leading-snug">
                    {p.name[language] || p.name.en}
                  </h3>
                  <p className="text-xs text-stone-500 font-medium mt-0.5">
                    {t.stock}: <strong className="text-[#1A2E1A]">{p.availableStockKg} {p.unit}</strong>
                  </p>
                </div>
              </div>

              <div className="text-right">
                <span className="text-xl font-extrabold text-[#1A2E1A] block">
                  ₹{p.pricePerKg}
                </span>
                <span className="text-[11px] text-stone-500">/{p.unit}</span>
              </div>
            </div>

            <div className="pt-3 border-t border-stone-100 flex items-center justify-between text-xs text-stone-600">
              <span>Min Order: <strong>{p.minQuantityKg} {p.unit}</strong></span>
              <span className="text-emerald-700 font-bold">● Active in Marketplace</span>
            </div>
          </div>
        ))}
      </div>

      {/* ADD PRODUCT MODAL */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-[2rem] max-w-md w-full p-6 shadow-2xl border border-[#E5E9E1] animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between pb-3 border-b border-stone-100">
              <h2 className="text-lg font-extrabold text-[#1A2E1A]">
                {t.addProduct}
              </h2>
              <button
                onClick={() => setShowAddModal(false)}
                className="p-2 rounded-2xl text-stone-400 hover:text-stone-700 hover:bg-stone-50 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="space-y-3.5 mt-4">
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">
                  Product Name in English (e.g. Tomato / Paddy)
                </label>
                <input
                  type="text"
                  required
                  value={nameEn}
                  onChange={e => setNameEn(e.target.value)}
                  placeholder="e.g. Ponni Paddy / Country Tomato"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E9E1] bg-[#F9FAF8] text-sm font-semibold focus:outline-hidden focus:border-emerald-700 focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">
                  Product Name in Tamil (விளைபொருள் பெயர்)
                </label>
                <input
                  type="text"
                  value={nameTa}
                  onChange={e => setNameTa(e.target.value)}
                  placeholder="எ.கா: பொன்னி நெல் / நாட்டு தக்காளி"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E9E1] bg-[#F9FAF8] text-sm font-semibold focus:outline-hidden focus:border-emerald-700 focus:bg-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    Price per KG (₹)
                  </label>
                  <input
                    type="number"
                    min={1}
                    required
                    value={pricePerKg}
                    onChange={e => setPricePerKg(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E9E1] bg-[#F9FAF8] text-sm font-bold focus:outline-hidden focus:border-emerald-700 focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    Available Stock (KG)
                  </label>
                  <input
                    type="number"
                    min={1}
                    required
                    value={availableStockKg}
                    onChange={e => setAvailableStockKg(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E9E1] bg-[#F9FAF8] text-sm font-bold focus:outline-hidden focus:border-emerald-700 focus:bg-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    Category
                  </label>
                  <select
                    value={category}
                    onChange={e => setCategory(e.target.value as any)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E9E1] bg-[#F9FAF8] text-xs font-semibold focus:outline-hidden focus:border-emerald-700 focus:bg-white"
                  >
                    <option value="grain">🌾 Grains / நெல்</option>
                    <option value="vegetable">🥦 Vegetables / காய்கறி</option>
                    <option value="fruit">🍌 Fruits / பழங்கள்</option>
                    <option value="spice">🌿 Spices / மசாலா</option>
                    <option value="dairy">🥛 Dairy / பால்</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    Icon Emoji
                  </label>
                  <select
                    value={emoji}
                    onChange={e => setEmoji(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E9E1] bg-[#F9FAF8] text-sm font-semibold focus:outline-hidden focus:border-emerald-700 focus:bg-white"
                  >
                    <option value="🌾">🌾 Paddy / Grains</option>
                    <option value="🍅">🍅 Tomato</option>
                    <option value="🧅">🧅 Onion</option>
                    <option value="🥥">🥥 Coconut</option>
                    <option value="🍌">🍌 Banana</option>
                    <option value="🌿">🌿 Turmeric / Herbs</option>
                    <option value="🌶️">🌶️ Chilli</option>
                    <option value="🥔">🥔 Potato</option>
                  </select>
                </div>
              </div>

              <div className="pt-2 flex gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="w-1/2 py-3 rounded-2xl border border-[#E5E9E1] text-stone-700 text-xs font-bold hover:bg-stone-50 cursor-pointer"
                >
                  {t.cancel}
                </button>
                <button
                  type="submit"
                  className="w-1/2 py-3 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold shadow-xs cursor-pointer"
                >
                  {t.save}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
