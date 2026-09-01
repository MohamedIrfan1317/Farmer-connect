import React, { useState, useRef, useEffect } from 'react';
import { Search, X, ShoppingCart, MapPin, Star, ArrowRight, Sparkles, Check, Building2, Tag } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { translations } from '../../i18n/translations';
import { ProductItem, UserProfile, BulkRequirement } from '../../types';
import { soundEffects } from '../../utils/audio';

interface GlobalSearchBarProps {
  className?: string;
}

export const GlobalSearchBar: React.FC<GlobalSearchBarProps> = ({ className = '' }) => {
  const {
    language,
    products,
    allUsers,
    bulkRequirements,
    addToCart,
    setActiveTab,
    currentUser
  } = useApp();

  const t = translations[language];
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState<'all' | 'products' | 'farms' | 'deals'>('all');
  const [addedProductId, setAddedProductId] = useState<string | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Close on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Keyboard shortcut (⌘K or /) to focus search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsOpen(true);
        inputRef.current?.focus();
      } else if (e.key === '/' && document.activeElement !== inputRef.current && document.activeElement?.tagName !== 'INPUT' && document.activeElement?.tagName !== 'TEXTAREA') {
        e.preventDefault();
        setIsOpen(true);
        inputRef.current?.focus();
      } else if (e.key === 'Escape') {
        setIsOpen(false);
        inputRef.current?.blur();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const normalizedQuery = query.trim().toLowerCase();

  // 1. Filtered Products
  const matchingProducts: ProductItem[] = products.filter(p => {
    if (!normalizedQuery) return true;
    const nameEn = p.name.en?.toLowerCase() || '';
    const nameTa = p.name.ta?.toLowerCase() || '';
    const nameHi = p.name.hi?.toLowerCase() || '';
    const category = p.category?.toLowerCase() || '';
    const seller = p.sellerName?.toLowerCase() || '';
    const desc = p.description?.toLowerCase() || '';
    return (
      nameEn.includes(normalizedQuery) ||
      nameTa.includes(normalizedQuery) ||
      nameHi.includes(normalizedQuery) ||
      category.includes(normalizedQuery) ||
      seller.includes(normalizedQuery) ||
      desc.includes(normalizedQuery)
    );
  });

  // 2. Filtered Farms & Farmers
  const farmers = allUsers.filter(u => u.role === 'seller');
  const matchingFarms: UserProfile[] = farmers.filter(u => {
    if (!normalizedQuery) return true;
    const farmName = u.farmName?.toLowerCase() || '';
    const name = u.name?.toLowerCase() || '';
    const city = u.location.city?.toLowerCase() || '';
    const address = u.location.address?.toLowerCase() || '';
    return (
      farmName.includes(normalizedQuery) ||
      name.includes(normalizedQuery) ||
      city.includes(normalizedQuery) ||
      address.includes(normalizedQuery)
    );
  });

  // 3. Filtered Active Bulk Deals & Requirements
  const matchingDeals: BulkRequirement[] = bulkRequirements.filter(d => {
    if (!normalizedQuery) return true;
    const crop = d.productName?.toLowerCase() || '';
    const buyer = d.buyerName?.toLowerCase() || '';
    const business = d.buyerBusinessName?.toLowerCase() || '';
    const notes = d.additionalRequirements?.toLowerCase() || '';
    return (
      crop.includes(normalizedQuery) ||
      buyer.includes(normalizedQuery) ||
      business.includes(normalizedQuery) ||
      notes.includes(normalizedQuery)
    );
  });

  const totalResultsCount =
    (activeFilter === 'all' || activeFilter === 'products' ? matchingProducts.length : 0) +
    (activeFilter === 'all' || activeFilter === 'farms' ? matchingFarms.length : 0) +
    (activeFilter === 'all' || activeFilter === 'deals' ? matchingDeals.length : 0);

  const handleAddToCart = (e: React.MouseEvent, product: ProductItem) => {
    e.stopPropagation();
    addToCart(product, 1);
    soundEffects.playSuccess();
    setAddedProductId(product.id);
    setTimeout(() => {
      setAddedProductId(null);
    }, 1500);
  };

  const handleSelectProduct = (product: ProductItem) => {
    if (currentUser?.role === 'seller') {
      setActiveTab('products');
    } else {
      setActiveTab('home');
    }
    setIsOpen(false);
  };

  const handleSelectFarm = (farm: UserProfile) => {
    if (currentUser?.role === 'seller') {
      setActiveTab('home');
    } else {
      setActiveTab('home');
    }
    setIsOpen(false);
  };

  const handleSelectDeal = (deal: BulkRequirement) => {
    if (currentUser?.role === 'seller') {
      setActiveTab('requirements');
    } else {
      setActiveTab('deals');
    }
    setIsOpen(false);
  };

  const trendingTags = [
    { label: language === 'ta' ? 'நாட்டு தக்காளி' : language === 'hi' ? 'देसी टमाटर' : 'Tomatoes', q: 'Tomato' },
    { label: language === 'ta' ? 'பொன்னி நெல்' : language === 'hi' ? 'पोन्नी धान' : 'Ponni Rice', q: 'Ponni' },
    { label: language === 'ta' ? 'பண்ணை இளநீர்' : language === 'hi' ? 'नारियल पानी' : 'Tender Coconut', q: 'Coconut' },
    { label: 'Selvam Farms', q: 'Selvam' },
    { label: language === 'ta' ? '800kg மொத்த கொள்முதல்' : '800kg Bulk Deal', q: '800' }
  ];

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      {/* Search Input Box */}
      <div className="relative flex items-center">
        <div className="absolute left-3.5 pointer-events-none flex items-center text-stone-400">
          <Search className="w-4 h-4 text-emerald-800/80" />
        </div>

        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            if (!isOpen) setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          placeholder={t.searchPlaceholderGlobal || 'Search products, farms, active deals...'}
          className="w-full bg-[#F2F5F0] hover:bg-[#EBEEE8] focus:bg-white text-[#1A2E1A] font-semibold text-xs sm:text-sm pl-10 pr-16 py-2 rounded-2xl border border-[#E5E9E1] focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20 shadow-inner transition-all outline-none placeholder:text-stone-400 placeholder:font-medium truncate"
          aria-label="Global marketplace search"
        />

        {/* Clear Button & Shortcut Badge */}
        <div className="absolute right-2.5 flex items-center gap-1">
          {query ? (
            <button
              onClick={() => {
                setQuery('');
                inputRef.current?.focus();
              }}
              className="p-1 rounded-xl text-stone-400 hover:text-stone-700 hover:bg-stone-200/60 transition cursor-pointer"
              title="Clear search"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          ) : (
            <kbd className="hidden lg:inline-flex items-center px-1.5 py-0.5 text-[10px] font-mono font-bold text-stone-400 bg-white/80 border border-stone-200 rounded-lg shadow-xs">
              /
            </kbd>
          )}
        </div>
      </div>

      {/* Floating Bento Search Dropdown */}
      {isOpen && (
        <div className="absolute top-full left-0 sm:left-auto sm:right-0 md:left-0 mt-2 w-[calc(100vw-2rem)] sm:w-[480px] md:w-[540px] max-w-[95vw] bg-white rounded-3xl shadow-2xl border border-[#E5E9E1] p-3 z-50 animate-in fade-in zoom-in-95 duration-150 max-h-[75vh] flex flex-col overflow-hidden">
          
          {/* Header & Filter Pills */}
          <div className="flex items-center justify-between gap-1 pb-2.5 border-b border-stone-100 overflow-x-auto no-scrollbar">
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                onClick={() => setActiveFilter('all')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                  activeFilter === 'all'
                    ? 'bg-[#1A2E1A] text-white shadow-xs'
                    : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                }`}
              >
                <span>{t.searchAll}</span>
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                  activeFilter === 'all' ? 'bg-emerald-500/30 text-emerald-200' : 'bg-stone-200 text-stone-600'
                }`}>
                  {matchingProducts.length + matchingFarms.length + matchingDeals.length}
                </span>
              </button>

              <button
                onClick={() => setActiveFilter('products')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                  activeFilter === 'products'
                    ? 'bg-[#1A2E1A] text-white shadow-xs'
                    : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                }`}
              >
                <span>🌾 {t.searchProducts}</span>
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                  activeFilter === 'products' ? 'bg-emerald-500/30 text-emerald-200' : 'bg-stone-200 text-stone-600'
                }`}>
                  {matchingProducts.length}
                </span>
              </button>

              <button
                onClick={() => setActiveFilter('farms')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                  activeFilter === 'farms'
                    ? 'bg-[#1A2E1A] text-white shadow-xs'
                    : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                }`}
              >
                <span>🏡 {t.searchFarms}</span>
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                  activeFilter === 'farms' ? 'bg-emerald-500/30 text-emerald-200' : 'bg-stone-200 text-stone-600'
                }`}>
                  {matchingFarms.length}
                </span>
              </button>

              <button
                onClick={() => setActiveFilter('deals')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                  activeFilter === 'deals'
                    ? 'bg-[#1A2E1A] text-white shadow-xs'
                    : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                }`}
              >
                <span>📦 {t.searchDeals}</span>
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                  activeFilter === 'deals' ? 'bg-emerald-500/30 text-emerald-200' : 'bg-stone-200 text-stone-600'
                }`}>
                  {matchingDeals.length}
                </span>
              </button>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-lg text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition shrink-0 ml-1 cursor-pointer"
              title="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Quick Trending Tags if query is empty */}
          {!query && (
            <div className="py-2.5 px-1 border-b border-stone-100">
              <p className="text-[11px] font-extrabold text-stone-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                <span>{t.trendingSearches}</span>
              </p>
              <div className="flex flex-wrap gap-1.5">
                {trendingTags.map((tag, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setQuery(tag.q);
                      inputRef.current?.focus();
                    }}
                    className="px-2.5 py-1 rounded-xl bg-[#F9FAF8] border border-[#E5E9E1] text-[11px] font-bold text-[#1A2E1A] hover:bg-emerald-50 hover:border-emerald-200 hover:text-emerald-900 transition flex items-center gap-1 cursor-pointer"
                  >
                    <Tag className="w-3 h-3 text-emerald-600" />
                    <span>{tag.label}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Results List */}
          <div className="overflow-y-auto divide-y divide-stone-100 pt-1 space-y-3">
            {totalResultsCount === 0 ? (
              <div className="p-8 text-center">
                <div className="w-12 h-12 rounded-2xl bg-stone-100 flex items-center justify-center text-xl mx-auto mb-2 text-stone-400">
                  🔍
                </div>
                <p className="text-sm font-extrabold text-[#1A2E1A]">{t.noResultsFound}</p>
                <p className="text-xs text-stone-500 mt-1">
                  Try searching for crops like &quot;Paddy&quot;, &quot;Tomato&quot;, or farmer &quot;Selvam&quot;
                </p>
              </div>
            ) : (
              <>
                {/* 1. Products Section */}
                {(activeFilter === 'all' || activeFilter === 'products') && matchingProducts.length > 0 && (
                  <div className="pt-2">
                    <div className="px-2 py-1 flex items-center justify-between text-[11px] font-extrabold text-stone-400 uppercase tracking-wider">
                      <span>🌾 {t.searchProducts} ({matchingProducts.length})</span>
                    </div>

                    <div className="space-y-1.5 mt-1">
                      {matchingProducts.map(p => (
                        <div
                          key={p.id}
                          onClick={() => handleSelectProduct(p)}
                          className="group p-2.5 rounded-2xl hover:bg-[#F9FAF8] border border-transparent hover:border-[#E5E9E1] transition flex items-center justify-between gap-3 cursor-pointer"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="w-11 h-11 rounded-2xl bg-white border border-[#E5E9E1] flex items-center justify-center text-2xl shadow-xs group-hover:scale-105 transition shrink-0">
                              {p.imageEmoji}
                            </div>
                            <div className="min-w-0">
                              <div className="flex items-center gap-1.5">
                                <h4 className="text-xs sm:text-sm font-extrabold text-[#1A2E1A] truncate">
                                  {p.name[language] || p.name.en}
                                </h4>
                                {p.freshness === 'organic' && (
                                  <span className="text-[9px] font-extrabold px-1.5 py-0.2 rounded-full bg-emerald-100 text-emerald-900 shrink-0">
                                    Organic
                                  </span>
                                )}
                              </div>
                              <p className="text-[11px] text-stone-500 font-medium truncate mt-0.5">
                                ₹{p.pricePerKg}/{p.unit || 'kg'} • {p.sellerName} ({p.sellerLocation.city})
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <span className="text-xs font-black text-emerald-800">
                              ₹{p.pricePerKg}
                            </span>
                            <button
                              onClick={(e) => handleAddToCart(e, p)}
                              className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition flex items-center gap-1 cursor-pointer shadow-xs ${
                                addedProductId === p.id
                                  ? 'bg-emerald-600 text-white'
                                  : 'bg-[#1A2E1A] text-white hover:bg-emerald-900 active:scale-95'
                              }`}
                              title={t.quickAdd}
                            >
                              {addedProductId === p.id ? (
                                <>
                                  <Check className="w-3.5 h-3.5" />
                                  <span>Added</span>
                                </>
                              ) : (
                                <>
                                  <ShoppingCart className="w-3.5 h-3.5" />
                                  <span>+ Add</span>
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 2. Farms & Farmers Section */}
                {(activeFilter === 'all' || activeFilter === 'farms') && matchingFarms.length > 0 && (
                  <div className="pt-2">
                    <div className="px-2 py-1 flex items-center justify-between text-[11px] font-extrabold text-stone-400 uppercase tracking-wider">
                      <span>🏡 {t.searchFarms} ({matchingFarms.length})</span>
                    </div>

                    <div className="space-y-1.5 mt-1">
                      {matchingFarms.map(f => (
                        <div
                          key={f.id}
                          onClick={() => handleSelectFarm(f)}
                          className="group p-2.5 rounded-2xl hover:bg-[#F9FAF8] border border-transparent hover:border-[#E5E9E1] transition flex items-center justify-between gap-3 cursor-pointer"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="w-11 h-11 rounded-2xl bg-emerald-50 border border-emerald-200/60 text-emerald-900 flex items-center justify-center text-xl shadow-xs group-hover:scale-105 transition shrink-0">
                              🌾
                            </div>
                            <div className="min-w-0">
                              <div className="flex items-center gap-1.5">
                                <h4 className="text-xs sm:text-sm font-extrabold text-[#1A2E1A] truncate">
                                  {f.farmName || f.name}
                                </h4>
                                <span className="inline-flex items-center gap-0.5 text-[10px] font-extrabold text-amber-700 bg-amber-50 border border-amber-200 px-1.5 py-0.2 rounded-md">
                                  <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                                  <span>{f.rating || 4.9}</span>
                                </span>
                              </div>
                              <p className="text-[11px] text-stone-500 font-medium truncate mt-0.5 flex items-center gap-1">
                                <MapPin className="w-3 h-3 text-stone-400 shrink-0" />
                                <span className="truncate">{f.location.address}, {f.location.city}</span>
                                <span className="text-stone-300">•</span>
                                <span className="text-emerald-700 font-bold shrink-0">{f.totalDeals || 90}+ deals</span>
                              </p>
                            </div>
                          </div>

                          <button
                            onClick={() => handleSelectFarm(f)}
                            className="px-3 py-1.5 rounded-xl bg-white border border-[#E5E9E1] hover:bg-stone-50 text-[#1A2E1A] text-xs font-bold transition flex items-center gap-1 shrink-0 shadow-xs cursor-pointer"
                          >
                            <span>{t.viewFarm}</span>
                            <ArrowRight className="w-3 h-3" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 3. Active Deals Section */}
                {(activeFilter === 'all' || activeFilter === 'deals') && matchingDeals.length > 0 && (
                  <div className="pt-2">
                    <div className="px-2 py-1 flex items-center justify-between text-[11px] font-extrabold text-stone-400 uppercase tracking-wider">
                      <span>📦 {t.searchDeals} ({matchingDeals.length})</span>
                    </div>

                    <div className="space-y-1.5 mt-1">
                      {matchingDeals.map(d => (
                        <div
                          key={d.id}
                          onClick={() => handleSelectDeal(d)}
                          className="group p-2.5 rounded-2xl hover:bg-[#F9FAF8] border border-transparent hover:border-[#E5E9E1] transition flex items-center justify-between gap-3 cursor-pointer"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="w-11 h-11 rounded-2xl bg-amber-50 border border-amber-200/80 text-amber-900 flex items-center justify-center text-xl shadow-xs group-hover:scale-105 transition shrink-0">
                              📦
                            </div>
                            <div className="min-w-0">
                              <div className="flex items-center gap-1.5">
                                <h4 className="text-xs sm:text-sm font-extrabold text-[#1A2E1A] truncate">
                                  {d.productName} ({d.quantityKg} kg)
                                </h4>
                                <span className="text-[9px] font-extrabold px-1.5 py-0.2 rounded-full bg-amber-100 text-amber-900 border border-amber-200">
                                  Bulk Deal
                                </span>
                              </div>
                              <p className="text-[11px] text-stone-500 font-medium truncate mt-0.5 flex items-center gap-1">
                                <Building2 className="w-3 h-3 text-stone-400 shrink-0" />
                                <span className="truncate">{d.buyerBusinessName || d.buyerName}</span>
                                <span className="text-stone-300">•</span>
                                <span className="text-emerald-700 font-bold shrink-0">Target: ₹{d.expectedPricePerKg || 35}/kg</span>
                              </p>
                            </div>
                          </div>

                          <button
                            onClick={() => handleSelectDeal(d)}
                            className="px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 hover:bg-emerald-100 text-xs font-bold transition flex items-center gap-1 shrink-0 shadow-xs cursor-pointer"
                          >
                            <span>{t.viewDeal}</span>
                            <ArrowRight className="w-3 h-3" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}
          </div>

          {/* Footer Bar */}
          <div className="pt-2.5 mt-2 border-t border-stone-100 flex items-center justify-between text-[11px] text-stone-400 font-medium px-1">
            <span>Press <kbd className="font-mono bg-stone-100 px-1.5 py-0.5 rounded text-stone-600 font-bold text-[10px]">ESC</kbd> to close</span>
            <span className="text-emerald-800 font-bold">100% Direct Farmer Marketplace</span>
          </div>
        </div>
      )}
    </div>
  );
};
