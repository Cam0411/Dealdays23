
import React, { useState } from 'react';
import { ShoppingBag, ClipboardList, ChevronLeft, ChevronRight, Clock, MapPin, Zap, TrendingUp, Sparkles, PlusCircle } from 'lucide-react';
import { Cart } from './Cart';
import { Orders } from './Orders';
import { useApp } from '../AppContext';
import { ProductCard } from '../components/ProductCard';

export const Shopping: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'cart' | 'orders'>('cart');
  const { setCurrentPage, previousPage, wishlist, products, user } = useApp();

  const handleBack = () => {
    if (previousPage === 'shopping' || previousPage === 'product-detail' || previousPage === 'checkout-time') {
      setCurrentPage('home');
    } else {
      setCurrentPage(previousPage);
    }
  };

  const savedProducts = products.filter(p => wishlist.includes(p.id)).slice(0, 4);

  return (
    <div className="min-h-screen dark:bg-gray-900 bg-[#FDFDFD] flex flex-col pb-24 transition-colors">
      {/* Header with Back Button */}
      <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl p-4 pt-12 sticky top-0 z-50 border-b border-gray-100 dark:border-gray-700 shadow-sm">
        <div className="flex items-center justify-between mb-5">
           <div className="flex items-center gap-4">
              <button 
                onClick={handleBack} 
                className="p-2.5 bg-gray-50 dark:bg-gray-700 hover:bg-pink-50 dark:hover:bg-pink-900/20 text-gray-800 dark:text-white rounded-2xl transition-all active:scale-90 border border-gray-100 dark:border-gray-600 shadow-sm"
              >
                <ChevronLeft size={22} />
              </button>
              <h1 className="text-2xl font-black font-header text-gray-800 dark:text-white tracking-tighter">🧺 Đi chợ thôi!</h1>
           </div>
           {activeTab === 'cart' && (
             <button 
              onClick={() => setCurrentPage('shopping-plans')}
              className="text-[#E11145] p-2 bg-pink-50 dark:bg-pink-900/20 rounded-xl active:scale-90 transition-all"
             >
               <PlusCircle size={22} />
             </button>
           )}
        </div>

        {/* Tab Control */}
        <div className="flex bg-gray-100/50 dark:bg-gray-700/50 p-1.5 rounded-[22px] border border-gray-50 dark:border-gray-600">
           <button 
            onClick={() => setActiveTab('cart')}
            className={`flex-1 flex items-center justify-center gap-2.5 py-3.5 rounded-[18px] text-[11px] font-black uppercase tracking-widest transition-all duration-500 ${activeTab === 'cart' ? 'bg-white dark:bg-gray-600 text-[#E11145] shadow-lg scale-[1.02]' : 'text-gray-400 dark:text-gray-500 hover:text-gray-600'}`}
           >
             <ShoppingBag size={18} />
             Giỏ hàng
           </button>
           <button 
            onClick={() => setActiveTab('orders')}
            className={`flex-1 flex items-center justify-center gap-2.5 py-3.5 rounded-[18px] text-[11px] font-black uppercase tracking-widest transition-all duration-500 ${activeTab === 'orders' ? 'bg-white dark:bg-gray-600 text-[#E11145] shadow-lg scale-[1.02]' : 'text-gray-400 dark:text-gray-500 hover:text-gray-600'}`}
           >
             <ClipboardList size={18} />
             Đơn hàng
           </button>
        </div>
      </div>

      {activeTab === 'cart' ? (
        <div className="flex-1 animate-fade-in no-scrollbar overflow-y-auto p-5 space-y-8">
          {/* Status Dash Card */}
          <div className="bg-white dark:bg-gray-800 rounded-[36px] p-6 flex items-center gap-5 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.08)] border border-gray-100 dark:border-gray-700 relative overflow-hidden group">
             <div className="absolute top-0 right-0 w-32 h-32 bg-orange-50 dark:bg-orange-900/10 rounded-full translate-x-16 -translate-y-16 group-hover:scale-125 transition-transform duration-700" />
             <div className="w-16 h-16 bg-orange-50 dark:bg-orange-900/20 rounded-[24px] flex items-center justify-center text-4xl shadow-inner shrink-0">📦</div>
             <div className="flex-1 min-w-0">
                <p className="text-xs font-bold text-gray-500 dark:text-gray-400">
                  <span className="font-header font-black uppercase text-[#E11145]">{user.name.split(' ').pop()}</span> ơi,
                </p>
                <p className="text-base font-black text-gray-800 dark:text-white leading-tight mt-0.5">Bạn đang có <span className="text-[#E11145]">01 đơn hàng</span> chờ lấy!</p>
                <div className="mt-3 h-2 w-full bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                   <div className="bg-gradient-to-r from-orange-400 to-[#E11145] h-full w-[65%] rounded-full shadow-[0_0_8px_rgba(225,17,69,0.3)]" />
                </div>
             </div>
             <button 
              onClick={() => setActiveTab('orders')}
              className="bg-[#E11145] text-white p-3 rounded-2xl shadow-xl shadow-pink-100 dark:shadow-none active:scale-90 transition-all z-10"
             >
               <ChevronRight size={20} />
             </button>
          </div>

          {/* Saved Section */}
          <div>
            <div className="flex justify-between items-center mb-5 px-1">
              <div className="flex items-center gap-2">
                 <h2 className="text-xl font-header font-black text-blue-600 dark:text-blue-400">Sản phẩm đã lưu</h2>
                 <Sparkles size={16} className="text-blue-400 animate-pulse" />
              </div>
              <button 
                onClick={() => setCurrentPage('saved')}
                className="text-[10px] text-gray-400 font-black uppercase tracking-widest border-b border-gray-200"
              >
                Xem tất cả
              </button>
            </div>
            
            {savedProducts.length === 0 ? (
              <div className="p-10 text-center bg-gray-50 dark:bg-gray-800/50 rounded-[32px] border-2 border-dashed border-gray-200 dark:border-gray-700">
                <p className="text-xs text-gray-400 font-bold italic">Chưa có sản phẩm nào được lưu.</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-4">
                {savedProducts.map(p => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            )}
          </div>

          {/* Large Navigation Stack Cards */}
          <div className="space-y-6">
            <button 
              onClick={() => setCurrentPage('favorite-stores')}
              className="w-full relative group"
            >
              <div className="absolute top-0 left-4 right-4 h-full bg-blue-200/50 rounded-[32px] -translate-y-3" />
              <div className="absolute top-0 left-2 right-2 h-full bg-blue-300/50 rounded-[32px] -translate-y-1.5" />
              <div className="relative bg-blue-100 dark:bg-blue-900/40 p-10 rounded-[36px] border border-blue-200 dark:border-blue-800 flex flex-col items-center gap-4 text-center shadow-lg transition-transform active:scale-[0.98]">
                 <h3 className="text-xl font-header font-black text-blue-800 dark:text-blue-200 uppercase tracking-tighter">Lưu theo cửa hàng</h3>
                 <div className="flex items-center gap-3">
                    <div className="flex -space-x-2.5">
                       <div className="w-10 h-10 rounded-full bg-red-500 border-2 border-white dark:border-gray-800 flex items-center justify-center text-[10px] text-white font-black">GO!</div>
                       <div className="w-10 h-10 rounded-full bg-green-500 border-2 border-white dark:border-gray-800 flex items-center justify-center text-[10px] text-white font-black">BHX</div>
                       <div className="w-10 h-10 rounded-full bg-pink-500 border-2 border-white dark:border-gray-800 flex items-center justify-center text-[10px] text-white font-black">AEON</div>
                    </div>
                    <span className="text-[11px] text-blue-400 font-black tracking-tight">~5 DANH SÁCH</span>
                 </div>
                 <div className="absolute bottom-5 right-5 w-12 h-12 bg-white dark:bg-gray-700 rounded-full flex items-center justify-center text-red-500 shadow-xl group-active:scale-90 transition-all border border-blue-50">
                    <ChevronRight size={24} strokeWidth={3} />
                 </div>
              </div>
            </button>

            <button 
              onClick={() => setCurrentPage('shopping-plans')}
              className="w-full relative group"
            >
              <div className="absolute top-0 left-4 right-4 h-full bg-yellow-200/50 rounded-[32px] -translate-y-3" />
              <div className="absolute top-0 left-2 right-2 h-full bg-yellow-300/50 rounded-[32px] -translate-y-1.5" />
              <div className="relative bg-yellow-100 dark:bg-yellow-900/40 p-10 rounded-[36px] border border-yellow-200 dark:border-yellow-800 flex flex-col items-center gap-4 text-center shadow-lg transition-transform active:scale-[0.98]">
                 <h3 className="text-xl font-header font-black text-yellow-800 dark:text-yellow-200 uppercase tracking-tighter leading-tight px-4">Kế hoạch mua sắm cá nhân</h3>
                 <div className="flex items-center gap-3">
                    <span className="text-2xl">🧺🥩🧴🥬</span>
                    <span className="text-[11px] text-yellow-600/60 font-black tracking-tight">+4 KẾ HOẠCH</span>
                 </div>
                 <div className="absolute bottom-5 right-5 w-12 h-12 bg-white dark:bg-gray-700 rounded-full flex items-center justify-center text-red-500 shadow-xl group-active:scale-90 transition-all border border-yellow-50">
                    <ChevronRight size={24} strokeWidth={3} />
                 </div>
              </div>
            </button>
          </div>

          <div className="flex-1">
            <Cart />
          </div>
        </div>
      ) : (
        <div className="flex-1 animate-fade-in no-scrollbar overflow-y-auto">
          <Orders />
        </div>
      )}
    </div>
  );
};
