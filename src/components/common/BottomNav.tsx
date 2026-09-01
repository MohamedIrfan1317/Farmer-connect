import React from 'react';
import {
  Home,
  ShoppingBag,
  Package,
  FileText,
  DollarSign,
  User,
  ShoppingCart,
  Layers,
  MessageSquare,
  Handshake
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { translations } from '../../i18n/translations';

export const BottomNav: React.FC = () => {
  const { currentUser, activeTab, setActiveTab, language, cart, orders, bulkRequirements } = useApp();
  const t = translations[language];

  if (!currentUser) return null;

  // Active uncompleted orders count
  const activeOrdersCount = orders.filter(o => o.status !== 'DELIVERED' && o.status !== 'REJECTED').length;
  // Bulk responses count
  const bulkResponsesCount = bulkRequirements.reduce((acc, r) => acc + (r.responses?.length || 0), 0);

  // Configure navigation tabs depending on user role
  let navItems: { id: string; label: string; icon: React.ReactNode; badge?: number }[] = [];

  if (currentUser.role === 'seller') {
    navItems = [
      { id: 'home', label: t.home, icon: <Home className="w-5 h-5" /> },
      { id: 'orders', label: t.orders, icon: <Package className="w-5 h-5" />, badge: activeOrdersCount > 0 ? activeOrdersCount : undefined },
      { id: 'products', label: t.products, icon: <ShoppingBag className="w-5 h-5" /> },
      { id: 'earnings', label: t.earnings, icon: <DollarSign className="w-5 h-5" /> },
      { id: 'profile', label: t.profile, icon: <User className="w-5 h-5" /> }
    ];
  } else if (currentUser.buyerType === 'bulk') {
    navItems = [
      { id: 'home', label: t.home, icon: <Home className="w-5 h-5" /> },
      { id: 'requirements', label: t.requirements, icon: <FileText className="w-5 h-5" /> },
      { id: 'responses', label: t.responses, icon: <MessageSquare className="w-5 h-5" />, badge: bulkResponsesCount > 0 ? bulkResponsesCount : undefined },
      { id: 'deals', label: t.deals, icon: <Handshake className="w-5 h-5" /> },
      { id: 'profile', label: t.profile, icon: <User className="w-5 h-5" /> }
    ];
  } else {
    // Grocery Buyer
    navItems = [
      { id: 'home', label: t.home, icon: <Home className="w-5 h-5" /> },
      { id: 'products', label: t.products, icon: <Layers className="w-5 h-5" /> },
      { id: 'cart', label: t.cart, icon: <ShoppingCart className="w-5 h-5" />, badge: cart.length > 0 ? cart.length : undefined },
      { id: 'orders', label: t.orders, icon: <Package className="w-5 h-5" />, badge: activeOrdersCount > 0 ? activeOrdersCount : undefined },
      { id: 'profile', label: t.profile, icon: <User className="w-5 h-5" /> }
    ];
  }

  return (
    <nav className="fixed bottom-3 inset-x-0 z-40 px-3 pointer-events-none">
      <div className="max-w-md mx-auto bg-white/95 backdrop-blur-md border border-[#E5E9E1] rounded-3xl py-1.5 px-2 shadow-lg shadow-stone-900/5 flex items-center justify-around pointer-events-auto">
        {navItems.map(item => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`relative flex flex-col items-center justify-center py-2 px-3 rounded-2xl min-w-[60px] transition active:scale-95 cursor-pointer ${
                isActive
                  ? 'text-[#1A2E1A] font-extrabold bg-[#F3F5F1] shadow-xs'
                  : 'text-stone-500 hover:text-[#1A2E1A] font-semibold'
              }`}
            >
              <div className="relative">
                {item.icon}
                {item.badge !== undefined && (
                  <span className="absolute -top-1.5 -right-2 bg-emerald-700 text-white text-[10px] font-black w-4 h-4 rounded-full flex items-center justify-center shadow-xs">
                    {item.badge}
                  </span>
                )}
              </div>
              <span className="text-[10px] mt-1 tracking-tight leading-none truncate max-w-[68px]">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
