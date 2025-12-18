
import React, { useState, useMemo } from 'react';
import { ChevronLeft, Share2, Heart, Star, MapPin, ChevronRight, Zap, ArrowRight, Play, ShoppingCart, Clock } from 'lucide-react';
import { useApp } from '../AppContext';
import { ProductCard } from '../components/ProductCard';

export const StoreDetail: React.FC = () => {
  const { selectedStore, setCurrentPage, products, addToCart } = useApp();
  const [activeTab, setActiveTab] = useState('Shop');
  const [selectedDate, setSelectedDate] = useState(15);

  if (!selectedStore) return null;

  const storeProducts = products.filter(p => p.store.id === selectedStore.id);
  const hotDeals = storeProducts.filter(p => p.isHotDeal);

  const dates = [
    { day: 12, label: 'Mon' },
    { day: 13, label: 'Tue' },
    { day: 14, label: 'Wed' },
    { day: 15, label: 'Thu' },
    { day: 16, label: 'Fri' },
    { day: 17, label: 'Sat' },
    { day: 18, label: 'Sun' },
  ];

  const tabs = ['Shop', 'Sản Phẩm', 'Danh mục hàng hóa', 'Khách hàng'];

  return (
    <div className="min-h-screen bg-[#FDFDFD] dark:bg-gray-900 pb-20 animate-fade-in overflow-x-hidden">
      {/* Banner & Header Overlay */}
      <div className="relative h-72 overflow-hidden shadow-xl">
        <img src={selectedStore.banner} className="w-full h-full object-cover transform scale-105" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/20"></div>
        
        {/* Top Actions */}
        <div className="absolute top-10 left-0 right-0 px-6 flex justify-between items-center z-10">
           <button 
             onClick={() => setCurrentPage('home')}
             className="p-3 bg-white/20 backdrop-blur-xl rounded-2xl text-white border border-white/20 shadow-2xl active:scale-90 transition-all"
           >
             <ChevronLeft size={24} />
           </button>
           <div className="flex gap-3">
              <button className="p-3 bg-white/20 backdrop-blur-xl rounded-2xl text-white border border-white/20 shadow-2xl active:scale-90 transition-all">
                <Heart size={20} />
              </button>
              <button className="p-3 bg-white/20 backdrop-blur-xl rounded-2xl text-white border border-white/20 shadow-2xl active:scale-90 transition-all">
                <Share2 size={20} />
              </button>
           </div>
        </div>

        {/* Floating Voice/Audio Button */}
        <button className="absolute bottom-16 left-8 w-14 h-14 bg-[#E11145] text-white rounded-full flex items-center justify-center shadow-2xl animate-pulse-custom z-10 border-4 border-white/20">
           <Play size={24} fill="currentColor" className="ml-1" />
        </button>
      </div>

      {/* Store Profile Profile Info */}
      <div className="relative px-6 -mt-16 mb-8">
        <div className="flex flex-col items-center bg-white dark:bg-gray-800 rounded-[44px] p-6 pt-0 shadow-2xl border border-gray-100 dark:border-gray-700">
           {/* Store Logo Circle */}
           <div className="w-28 h-28 rounded-[36px] border-4 border-white dark:border-gray-700 shadow-2xl overflow-hidden bg-white mb-4 -mt-14 p-1">
              <img src={selectedStore.logo} className="w-full h-full object-contain p-4" />
           </div>
           
           <h1 className="text-2xl font-header font-black text-[#4CAF50] dark:text-green-400 tracking-tight uppercase leading-none mb-2">
             {selectedStore.name}
           </h1>

           <div className="flex items-center gap-3 mb-6 bg-gray-50 dark:bg-gray-700/50 px-4 py-2 rounded-2xl">
              <div className="flex items-center gap-1.5 text-yellow-400">
                 <Star size={16} fill="currentColor" />
                 <span className="text-sm font-black text-gray-800 dark:text-gray-200">{selectedStore.rating}</span>
              </div>
              <div className="w-1 h-1 bg-gray-300 rounded-full"></div>
              <span className="text-[11px] text-gray-400 font-bold uppercase tracking-tighter">{(selectedStore.reviewCount/1000).toFixed(0)}k review</span>
              <div className="w-1 h-1 bg-gray-300 rounded-full"></div>
              <button className="text-[11px] text-[#E11145] font-black uppercase tracking-tighter border-b-2 border-pink-100 flex items-center">Xem review <ChevronRight size={12} /></button>
           </div>

           {/* Distance Cards */}
           <div className="grid grid-cols-2 gap-4 w-full">
              <div className="bg-gray-50 dark:bg-gray-900/50 p-4 rounded-3xl border border-gray-100 dark:border-gray-700 flex items-center gap-3">
                 <div className="p-2.5 bg-white dark:bg-gray-800 rounded-2xl text-[#E11145] shadow-sm">
                    <MapPin size={20} />
                 </div>
                 <div className="flex-1 min-w-0">
                    <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest leading-none mb-1">CÁCH {selectedStore.distance} KM</p>
                    <p className="text-[10px] text-gray-600 dark:text-gray-400 font-bold truncate leading-none">{selectedStore.address}</p>
                 </div>
              </div>
              <div className="bg-gray-50 dark:bg-gray-900/50 p-4 rounded-3xl border border-gray-100 dark:border-gray-700 flex flex-col justify-center items-center">
                  <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest leading-none mb-1">MỞ CỬA</p>
                  <p className="text-[10px] text-green-600 font-black tracking-tight">07:00 - 22:00</p>
              </div>
           </div>
        </div>
      </div>

      {/* Tabs Control */}
      <div className="flex border-b border-gray-100 dark:border-gray-700 mb-8 bg-[#009688] text-white shadow-lg">
         {tabs.map(tab => (
           <button 
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-4 text-[10px] font-black uppercase tracking-widest transition-all relative ${activeTab === tab ? 'bg-black/10' : 'opacity-60'}`}
           >
             {tab}
             {activeTab === tab && <div className="absolute bottom-0 left-0 right-0 h-1 bg-white" />}
           </button>
         ))}
      </div>

      <div className="px-6 space-y-10">
        {/* Mega Deals Section */}
        <div>
           <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2">
                 <h2 className="text-xl font-header font-black text-gray-900 dark:text-white uppercase tracking-tighter">Deal siêu hời</h2>
                 <div className="bg-[#E11145] text-white p-1.5 rounded-xl shadow-lg animate-bounce border border-white/20">
                   <Zap size={16} fill="currentColor" />
                 </div>
              </div>
              <button className="text-[11px] font-black text-[#E11145] uppercase tracking-tighter">Xem tất cả</button>
           </div>

           <div className="flex gap-5 overflow-x-auto no-scrollbar pb-4 -mx-1 px-1">
              {hotDeals.map(p => (
                <div key={p.id} className="min-w-[160px] relative group bg-white dark:bg-gray-800 rounded-[40px] p-4 shadow-md border border-gray-100 dark:border-gray-700 transition-all hover:shadow-xl">
                   <div className="h-32 bg-gray-50 dark:bg-gray-700 rounded-[28px] mb-4 flex items-center justify-center text-4xl overflow-hidden border border-gray-100 dark:border-gray-600">
                      <img src={p.image} className="w-full h-full object-contain p-4 transform group-hover:scale-110 transition-transform duration-500" />
                   </div>
                   <div className="absolute top-3 left-3 bg-[#E11145] text-white text-[10px] font-black px-2 py-1 rounded-xl shadow-lg border border-white/10">-{p.discountPercent}%</div>
                   
                   <div className="mb-4 px-1">
                      <h4 className="text-xs font-black text-gray-800 dark:text-white line-clamp-1 mb-1 leading-tight">{p.name}</h4>
                      <p className="text-[12px] font-black text-[#E11145] font-price">{new Intl.NumberFormat('vi-VN').format(p.salePrice)}đ</p>
                   </div>

                   <button 
                    onClick={() => addToCart(p, 1)}
                    className="w-full py-2.5 bg-gradient-to-r from-[#E11145] to-[#8A1F96] text-white rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-lg active:scale-95 transition-all"
                   >
                     Lưu Ngay
                   </button>
                </div>
              ))}
           </div>
        </div>

        {/* Weekly Deals Section */}
        <div>
           <div className="flex items-center gap-2 mb-6">
              <h2 className="text-xl font-header font-black text-gray-900 dark:text-white uppercase tracking-tighter">Deal trong tuần</h2>
              <div className="w-5 h-5 bg-purple-600 rounded-full text-white flex items-center justify-center text-[10px] shadow-lg animate-pulse">📅</div>
           </div>
           
           {/* Date Picker Scroller */}
           <div className="flex justify-between items-center mb-8 px-1">
              {dates.map(date => (
                <button 
                  key={date.day}
                  onClick={() => setSelectedDate(date.day)}
                  className={`flex flex-col items-center justify-center w-14 h-14 rounded-[22px] border-2 transition-all duration-300 relative ${selectedDate === date.day ? 'bg-[#E11145] border-[#E11145] text-white scale-110 shadow-xl' : 'border-gray-100 dark:border-gray-800 text-gray-400 bg-white dark:bg-gray-800'}`}
                >
                  <span className="text-xs font-black uppercase leading-none mb-1">{date.day}</span>
                  <span className="text-[8px] font-black opacity-60 uppercase leading-none tracking-widest">{date.label}</span>
                  {selectedDate === date.day && <div className="absolute -top-1 -right-1 w-3 h-3 bg-white rounded-full shadow-inner" />}
                </button>
              ))}
           </div>

           {/* Large Product Cards */}
           <div className="space-y-6">
              {storeProducts.slice(0, 4).map(p => (
                <div 
                  key={p.id} 
                  className="bg-white dark:bg-gray-800 rounded-[44px] p-5 flex gap-5 shadow-sm border border-gray-100 dark:border-gray-700 group hover:shadow-xl transition-all relative overflow-hidden active:scale-[0.98]"
                  onClick={() => { setCurrentPage('product-detail'); }}
                >
                   <div className="absolute top-[-20%] right-[-10%] w-32 h-32 bg-gray-50/50 dark:bg-gray-700/50 rounded-full blur-2xl pointer-events-none" />
                   
                   <div className="w-28 h-28 bg-gray-50 dark:bg-gray-700 rounded-[32px] flex items-center justify-center text-5xl shrink-0 overflow-hidden shadow-inner border dark:border-gray-600 p-2">
                      <img src={p.image} className="w-full h-full object-contain p-2 group-hover:scale-110 transition-transform duration-700 drop-shadow-md" />
                   </div>
                   
                   <div className="flex-1 min-w-0 flex flex-col justify-center py-1">
                      <div className="flex items-center gap-1.5 mb-1.5">
                         <span className="bg-orange-50 dark:bg-orange-900/20 text-orange-600 text-[8px] font-black px-2 py-0.5 rounded-full uppercase tracking-widest border border-orange-100/50">Best Seller</span>
                      </div>
                      <h4 className="text-base font-black text-gray-900 dark:text-white leading-tight mb-2 truncate">{p.name}</h4>
                      
                      <div className="flex items-center gap-4 mb-3">
                         <div className="flex items-center gap-1.5 text-gray-400 font-bold text-[10px] uppercase tracking-tighter">
                            <Clock size={12} className="text-[#E11145]" />
                            <span>10 min • 1 km</span>
                         </div>
                         <div className="flex items-center gap-1.5 text-gray-400 font-bold text-[10px] uppercase tracking-tighter">
                            <Star size={12} fill="#FACC15" className="text-yellow-400" />
                            <span>4.9 (400+)</span>
                         </div>
                      </div>

                      <div className="flex items-center justify-between mt-auto">
                         <div className="flex flex-col">
                            <span className="text-[9px] text-gray-400 line-through font-bold">{new Intl.NumberFormat('vi-VN').format(p.originalPrice)}đ</span>
                            <span className="text-lg font-black text-[#E11145] font-price leading-none">{new Intl.NumberFormat('vi-VN').format(p.salePrice)}đ</span>
                         </div>
                         <button 
                          onClick={(e) => { e.stopPropagation(); addToCart(p, 1); }}
                          className="text-white p-3 bg-[#E11145] rounded-2xl shadow-lg active:scale-90 transition-all border border-white/20"
                         >
                            <ShoppingCart size={18} />
                         </button>
                      </div>
                   </div>
                </div>
              ))}
           </div>
        </div>

        {/* Other Products Section */}
        <div>
           <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-header font-black text-gray-900 dark:text-white uppercase tracking-tighter">Sản phẩm khác trong shop</h2>
              <button className="text-[11px] font-black text-gray-400 uppercase tracking-widest">Xem tất cả</button>
           </div>
           <div className="grid grid-cols-2 gap-5">
              {storeProducts.slice(4, 10).map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
           </div>
        </div>
      </div>
    </div>
  );
};
