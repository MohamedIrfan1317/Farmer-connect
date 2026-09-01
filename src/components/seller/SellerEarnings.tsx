import React from 'react';
import { DollarSign, TrendingUp, CheckCircle2, ArrowUpRight, ShieldCheck, Download, Calendar } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { translations } from '../../i18n/translations';

export const SellerEarnings: React.FC = () => {
  const { language, orders, currentUser } = useApp();
  const t = translations[language];

  if (!currentUser) return null;

  const completed = orders.filter(o => o.status === 'DELIVERED');
  const dynamicTotal = completed.reduce((sum, o) => sum + o.totalAmount, 0);
  const totalPayout = 12450 + dynamicTotal;
  const todayEarnings = 1420 + dynamicTotal;

  const payoutHistory = [
    { id: 'TXN-901', date: 'Today, 2:30 PM', amount: 950, buyer: 'Lakshmi Priya', status: 'PAID_INSTANT_UPI', crop: 'Ponni Paddy' },
    { id: 'TXN-882', date: 'Yesterday', amount: 1280, buyer: 'Kavitha R', status: 'PAID_INSTANT_UPI', crop: 'Country Tomatoes' },
    { id: 'TXN-741', date: '28 Aug 2026', amount: 3600, buyer: 'Annapoorna Hotel', status: 'BANK_DIRECT_SETTLED', crop: 'Ponni Rice Bulk' },
    { id: 'TXN-612', date: '25 Aug 2026', amount: 840, buyer: 'Sundaram Store', status: 'PAID_INSTANT_UPI', crop: 'Shallots Onion' }
  ];

  return (
    <div className="space-y-6 pb-24 max-w-4xl mx-auto px-4 pt-4 select-none">
      <div>
        <h1 className="text-xl sm:text-2xl font-extrabold text-[#1A2E1A]">
          {t.earnings} & Payouts
        </h1>
        <p className="text-xs text-stone-500 mt-0.5">
          {language === 'ta' ? 'நேரடி வங்கி / UPI கணக்கு வருமான விவரங்கள் • 0% கமிஷன்' : 'Direct bank & UPI account settlement details with 0% platform deductions'}
        </p>
      </div>

      {/* Main Balance Bento Card */}
      <div className="bg-[#1A2E1A] text-white rounded-[2rem] p-6 sm:p-8 shadow-sm relative overflow-hidden border border-emerald-950">
        <div className="relative z-10 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-emerald-300 uppercase tracking-wider flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              {language === 'ta' ? 'நேரடி கணக்கு வைப்பு' : 'Direct Farmer Settlement Account'}
            </span>
            <span className="px-3 py-1 rounded-full bg-white/10 text-emerald-300 text-[11px] font-bold border border-white/10">
              UPI Active: selvam@okhdfcbank
            </span>
          </div>

          <div>
            <span className="text-xs text-stone-300 font-medium">{t.todayEarnings}</span>
            <h2 className="text-4xl sm:text-5xl font-black tracking-tight mt-1 text-white">
              ₹{todayEarnings.toLocaleString()}
            </h2>
          </div>

          {/* Sub-bento metrics grid */}
          <div className="pt-4 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div className="bg-white/5 p-3 rounded-2xl border border-white/10">
              <span className="text-stone-300 block">{language === 'ta' ? 'இந்த மாத மொத்த விற்பனை' : 'Total Monthly Payout'}</span>
              <span className="text-lg font-bold text-white mt-0.5 block">₹{totalPayout.toLocaleString()}</span>
            </div>
            <div className="bg-white/5 p-3 rounded-2xl border border-white/10">
              <span className="text-stone-300 block">{language === 'ta' ? 'நிறைவு செய்த ஆர்டர்கள்' : 'Completed Deals'}</span>
              <span className="text-lg font-bold text-white mt-0.5 block">{completed.length + 18}</span>
            </div>
            <div className="bg-white/5 p-3 rounded-2xl border border-white/10">
              <span className="text-stone-300 block">Platform Fee / Cut</span>
              <span className="text-lg font-bold text-emerald-400 mt-0.5 block">₹0 (Free)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Payout Transactions Log */}
      <div className="bg-white rounded-[2rem] p-5 sm:p-6 border border-[#E5E9E1] shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-extrabold text-[#1A2E1A] text-base">
            {language === 'ta' ? 'சமீபத்திய பரிவர்த்தனை வரலாறு' : 'Recent Payout Transactions'}
          </h3>
          <span className="text-xs text-emerald-800 font-bold flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>100% Settled</span>
          </span>
        </div>

        <div className="divide-y divide-stone-100">
          {payoutHistory.map(txn => (
            <div key={txn.id} className="py-3.5 flex items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-[#F9FAF8] text-emerald-800 border border-[#E5E9E1] flex items-center justify-center font-bold text-base shrink-0">
                  ₹
                </div>
                <div>
                  <h4 className="font-bold text-[#1A2E1A] text-sm leading-tight">
                    {txn.crop}
                  </h4>
                  <p className="text-stone-500 mt-0.5">
                    {txn.buyer} • {txn.date}
                  </p>
                </div>
              </div>

              <div className="text-right">
                <span className="text-base font-extrabold text-[#1A2E1A] block">
                  +₹{txn.amount}
                </span>
                <span className="text-[10px] font-bold text-emerald-800 uppercase">
                  {txn.status.replace(/_/g, ' ')}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
