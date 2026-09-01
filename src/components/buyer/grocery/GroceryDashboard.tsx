import React, { useState } from 'react';
import { Search, ShoppingBag, Plus, Minus, MapPin, Clock, ArrowRight, Sparkles, Check, ShoppingCart, X } from 'lucide-react';
import { useApp } from '../../../context/AppContext';
import { translations } from '../../../i18n/translations';
import { ProductItem, LocationCoordinates } from '../../../types';

export const GroceryDashboard: React.FC = () => {
  const {
    language,
    products,
    cart,
    addToCart,
    updateCartQty,
    removeFromCart,
    clearCart,
    placeGroceryOrder,
    setActiveTab,
    currentUser
  } = useApp();

  const t = translations[language];

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [showCartDrawer, setShowCartDrawer] = useState(false);
  const [deliveryAddress, setDeliveryAddress] = useState(
    currentUser?.location.address || 'Gandhipuram 4th Cross Road, Coimbatore'
  );
  const [isOrdering, setIsOrdering] = useState(false);

  // Filter products by category & search
  const filteredProducts = products.filter(p => {
    const matchesCategory = selectedCategory === 'all' || p.category === selectedCategory;
    const nameInLang = (p.name[language] || p.name.en).toLowerCase();
    const matchesSearch = !searchQuery || nameInLang.includes(searchQuery.toLowerCase()) || p.name.en.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const cartTotalAmount = cart.reduce((sum, item) => sum + (item.product.pricePerKg * item.quantityKg), 0);
  const cartTotalItemsCount = cart.reduce((sum, item) => sum + item.quantityKg, 0);

  const handleCheckout = () => {
    if (cart.length === 0) return;
    setIsOrdering(true);
    
    const deliveryLocation: LocationCoordinates = {
      lat: 11.0168,
      lng: 76.9558,
      address: deliveryAddress,
      city: 'Coimbatore',
      district: 'Coimbatore',
      state: 'Tamil Nadu'
    };

    placeGroceryOrder(deliveryLocation);
    setShowCartDrawer(false);
    setIsOrdering(false);
    setActiveTab('orders'); // Jump directly to Live Tracking
  };

  const categories = [
    { id: 'all', label: t.allCategories, icon: '🛒' },
    { id: 'grain', label: t.grains, icon: '🌾' },
    { id: 'vegetable', label: t.vegetables, icon: '🍅' },
    { id: 'fruit', label: t.fruits, icon: '🍌' },
    { id: 'spice', label: t.spices, icon: '🌿' },
    { id: 'dairy', label: t.dairy, icon: '🥛' }
  ];

  return (
    <div className="space-y-5 pb-28 max-w-4xl mx-auto px-4 pt-4 select-none">
      
      {/* 1. TOP BENTO PROMO BANNER */}
      <div className="bg-[#1A2E1A] text-white rounded-[2rem] p-5 sm:p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-emerald-950/20">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[11px] font-extrabold mb-2 border border-emerald-500/30">
            🌾 {t.directFromFarm}
          </span>
          <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-white">
            {language === 'ta' ? 'விவசாயிகளிடமிருந்து நேரடி வீட்டு டெலிவரி' : language === 'hi' ? 'किसानों से सीधी घरेलू डिलीवरी' : 'Direct Harvest Delivery at Fair Rates'}
          </h1>
          <p className="text-xs text-stone-300 mt-1 max-w-lg leading-relaxed">
            {language === 'ta' 
              ? 'அருகிலுள்ள விவசாயிகளிடமிருந்து 30 நிமிடங்களில் விரைவு டெலிவரி • இடைத்தரகர் இல்லை'
              : 'Directly sourced from Coimbatore & Pollachi farmers. Fast 30-min local dispatch.'}
          </p>
        </div>

        {/* View Cart Button */}
        {cart.length > 0 && (
          <button
            onClick={() => setShowCartDrawer(true)}
            className="px-5 py-3 rounded-2xl bg-white text-[#1A2E1A] font-extrabold text-sm shadow-md hover:bg-stone-100 transition active:scale-95 flex items-center justify-center gap-2 shrink-0 cursor-pointer"
          >
            <ShoppingCart className="w-4 h-4 text-emerald-700" />
            <span>{t.viewCart} ({cart.length}) • ₹{cartTotalAmount}</span>
          </button>
        )}
      </div>

      {/* 2. SEARCH & CATEGORY BENTO BAR */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
        <div className="sm:col-span-12 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t.searchProduce}
            className="w-full pl-11 pr-10 py-3.5 rounded-2xl border border-[#E5E9E1] bg-white text-xs sm:text-sm font-semibold text-[#1A2E1A] focus:outline-hidden focus:border-emerald-700 shadow-xs placeholder:text-stone-400"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* 3. CATEGORY FILTER CHIPS */}
        <div className="sm:col-span-12 flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          {categories.map(cat => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-2 rounded-2xl text-xs font-bold whitespace-nowrap transition flex items-center gap-1.5 cursor-pointer shrink-0 active:scale-95 ${
                  isSelected
                    ? 'bg-[#1A2E1A] text-white shadow-xs'
                    : 'bg-white text-stone-700 border border-[#E5E9E1] hover:bg-stone-50'
                }`}
              >
                <span>{cat.icon}</span>
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 4. PRODUCT CATALOG BENTO GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {filteredProducts.map(product => {
          const cartItem = cart.find(c => c.product.id === product.id);
          const currentQty = cartItem?.quantityKg || 0;

          return (
            <div
              key={product.id}
              className="bg-white rounded-3xl p-5 border border-[#E5E9E1] shadow-xs flex flex-col justify-between gap-4 transition hover:border-emerald-300"
            >
              <div>
                {/* Image & Freshness Tag */}
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div className="w-16 h-16 rounded-2xl bg-[#F9FAF8] text-[#1A2E1A] flex items-center justify-center text-4xl border border-[#E5E9E1] shrink-0">
                    {product.imageEmoji}
                  </div>
                  <div className="text-right">
                    <span className="text-xl font-extrabold text-[#1A2E1A] block">
                      ₹{product.pricePerKg}
                    </span>
                    <span className="text-[11px] text-stone-500 font-semibold">/{product.unit}</span>
                  </div>
                </div>

                {/* Product Name & Details */}
                <div>
                  <h3 className="font-extrabold text-[#1A2E1A] text-base leading-snug">
                    {product.name[language] || product.name.en}
                  </h3>
                  <p className="text-xs text-stone-500 mt-1 line-clamp-2 leading-relaxed">
                    {product.description}
                  </p>
                </div>

                {/* Farmer Info */}
                <div className="mt-3 pt-3 border-t border-stone-100 flex items-center justify-between text-xs text-stone-600">
                  <div className="flex items-center gap-1 text-emerald-800 font-semibold truncate">
                    <span>👨‍🌾</span>
                    <span className="truncate">{product.sellerName}</span>
                  </div>
                  <div className="text-stone-400 font-medium shrink-0 text-[11px]">
                    {product.availableStockKg} {product.unit} left
                  </div>
                </div>
              </div>

              {/* Add to Cart Stepper / Button */}
              <div>
                {currentQty === 0 ? (
                  <button
                    type="button"
                    onClick={() => addToCart(product, product.minQuantityKg)}
                    className="w-full py-3 px-4 rounded-2xl bg-emerald-700 hover:bg-emerald-800 active:scale-[0.98] text-white font-extrabold text-xs shadow-xs flex items-center justify-center gap-1.5 transition cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>{t.addToCart} ({product.minQuantityKg} {product.unit})</span>
                  </button>
                ) : (
                  <div className="flex items-center justify-between bg-[#F3F5F1] border border-[#E5E9E1] rounded-2xl p-1">
                    <button
                      onClick={() => updateCartQty(product.id, currentQty - 1)}
                      className="w-9 h-9 rounded-xl bg-white text-[#1A2E1A] font-extrabold flex items-center justify-center shadow-xs hover:bg-stone-100 transition active:scale-95 cursor-pointer"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="font-extrabold text-[#1A2E1A] text-xs sm:text-sm">
                      {currentQty} {product.unit} (₹{currentQty * product.pricePerKg})
                    </span>
                    <button
                      onClick={() => updateCartQty(product.id, currentQty + 1)}
                      className="w-9 h-9 rounded-xl bg-emerald-700 text-white font-extrabold flex items-center justify-center shadow-xs hover:bg-emerald-800 transition active:scale-95 cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* 5. FLOATING BENTO CART BOTTOM STRIP */}
      {cart.length > 0 && !showCartDrawer && (
        <div className="fixed bottom-18 inset-x-0 z-30 px-4 max-w-lg mx-auto pointer-events-none">
          <button
            onClick={() => setShowCartDrawer(true)}
            className="w-full p-4 rounded-3xl bg-[#1A2E1A] hover:bg-black text-white font-extrabold text-sm shadow-xl flex items-center justify-between transition active:scale-[0.98] cursor-pointer animate-in slide-in-from-bottom-4 duration-200 pointer-events-auto border border-emerald-950"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-2xl bg-white/10 flex items-center justify-center text-base">
                🛒
              </div>
              <div className="text-left">
                <p className="leading-tight text-sm font-bold">
                  {cart.length} {language === 'ta' ? 'பொருட்கள்' : 'Items'} ({cartTotalItemsCount} kg)
                </p>
                <p className="text-[11px] text-emerald-300 font-medium">
                  {language === 'ta' ? 'விரைவு டெலிவரி தயாராக உள்ளது' : 'Ready to dispatch nearby'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-base font-extrabold">₹{cartTotalAmount}</span>
              <ArrowRight className="w-5 h-5 text-emerald-400" />
            </div>
          </button>
        </div>
      )}

      {/* 6. CART DRAWER & CHECKOUT MODAL */}
      {showCartDrawer && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="bg-white rounded-t-3xl sm:rounded-[2rem] max-w-lg w-full p-6 shadow-2xl border border-[#E5E9E1] max-h-[90vh] overflow-y-auto space-y-4 animate-in slide-in-from-bottom duration-200">
            
            {/* Drawer Header */}
            <div className="flex items-center justify-between pb-3 border-b border-stone-100">
              <div className="flex items-center gap-2">
                <span className="text-xl">🛒</span>
                <h2 className="text-lg font-extrabold text-[#1A2E1A]">
                  {t.cart} ({cart.length} items)
                </h2>
              </div>
              <button
                onClick={() => setShowCartDrawer(false)}
                className="p-2 rounded-2xl text-stone-400 hover:text-stone-700 hover:bg-stone-50 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Cart Items List */}
            <div className="divide-y divide-stone-100 space-y-2">
              {cart.map(item => (
                <div key={item.product.id} className="pt-2 flex items-center justify-between gap-3 text-xs">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{item.product.imageEmoji}</span>
                    <div>
                      <h4 className="font-extrabold text-[#1A2E1A] text-sm">
                        {item.product.name[language] || item.product.name.en}
                      </h4>
                      <p className="text-stone-500">
                        ₹{item.product.pricePerKg}/{item.product.unit} • Farmer: {item.product.sellerName}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="flex items-center bg-[#F3F5F1] rounded-2xl p-1 border border-[#E5E9E1]">
                      <button
                        onClick={() => updateCartQty(item.product.id, item.quantityKg - 1)}
                        className="w-7 h-7 rounded-xl bg-white font-bold flex items-center justify-center hover:bg-stone-200 cursor-pointer"
                      >
                        -
                      </button>
                      <span className="px-2 font-bold text-stone-800">
                        {item.quantityKg}
                      </span>
                      <button
                        onClick={() => updateCartQty(item.product.id, item.quantityKg + 1)}
                        className="w-7 h-7 rounded-xl bg-emerald-700 text-white font-bold flex items-center justify-center hover:bg-emerald-800 cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                    <span className="w-14 text-right font-extrabold text-[#1A2E1A]">
                      ₹{item.product.pricePerKg * item.quantityKg}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Delivery Location Input */}
            <div className="bg-[#F9FAF8] p-4 rounded-2xl border border-[#E5E9E1] space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-stone-700">
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-emerald-700" />
                  <span>{t.deliveryLocation}</span>
                </span>
                <span className="text-emerald-800 font-semibold text-[11px]">
                  ~30-40 mins ETA
                </span>
              </div>
              <input
                type="text"
                value={deliveryAddress}
                onChange={(e) => setDeliveryAddress(e.target.value)}
                placeholder="Enter address..."
                className="w-full px-3 py-2.5 text-xs font-semibold rounded-xl bg-white border border-[#E5E9E1] focus:outline-hidden focus:border-emerald-700"
              />
            </div>

            {/* Total Amount & Price Breakdown */}
            <div className="pt-2 border-t border-stone-200 space-y-1.5 text-xs text-stone-600">
              <div className="flex justify-between">
                <span>{language === 'ta' ? 'பொருட்கள் தொகை' : 'Produce Subtotal'}</span>
                <span className="font-bold text-[#1A2E1A]">₹{cartTotalAmount}</span>
              </div>
              <div className="flex justify-between">
                <span>{language === 'ta' ? 'விவசாயி நேரடி டெலிவரி கட்டணம்' : 'Farmer Direct Dispatch'}</span>
                <span className="font-bold text-emerald-700">FREE</span>
              </div>
              <div className="flex justify-between text-base font-extrabold text-[#1A2E1A] pt-2 border-t border-stone-200">
                <span>{t.orderTotal}</span>
                <span>₹{cartTotalAmount}</span>
              </div>
            </div>

            {/* Rapido-Style PLACE ORDER Button */}
            <button
              type="button"
              onClick={handleCheckout}
              disabled={isOrdering}
              className="w-full py-4 px-6 rounded-2xl bg-emerald-700 hover:bg-emerald-800 active:scale-[0.98] text-white font-extrabold text-base shadow-lg shadow-emerald-950/10 flex items-center justify-center gap-2 transition cursor-pointer"
            >
              <span>{t.placeOrder}</span>
              <ArrowRight className="w-5 h-5" />
            </button>

            <p className="text-[11px] text-center text-stone-400">
              🔔 {language === 'ta' ? 'ஆர்டர் செய்ததும் அருகிலுள்ள விவசாயிகளுக்கு அறிவிப்பு செல்லும்.' : 'Request will be instantly broadcasted to all nearby farmers.'}
            </p>
          </div>
        </div>
      )}

    </div>
  );
};
