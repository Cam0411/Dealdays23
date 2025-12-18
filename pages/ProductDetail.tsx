
import React, { useState } from 'react';
import { ChevronLeft, Star, Heart, Share2, MapPin, Clock, ShieldCheck, ChevronRight, Plus, Minus, ShoppingCart, Zap } from 'lucide-react';
import { useApp } from '../AppContext';

export const ProductDetail: React.FC = () => {
  const { selectedProduct, setCurrentPage, addToCart } = useApp();
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState('desc');

  if (!selectedProduct) return null;

  const formatPrice = (p: number) => new Intl.NumberFormat('vi-VN').format(p) + 'đ';

  const renderImage = () => {
    if (selectedProduct.image.startsWith('http')) {
      return <img src={selectedProduct.image} alt={selectedProduct.name} className="w-full h-full object-contain p-8" />;
    }
    return <span>{selectedProduct.image}</span>;
  };

  return (
    <div className="bg-white dark:bg-gray-900 min-h-screen pb-32 transition-colors">
      {/* Header Actions */}
      <div className="fixed top-0 left-0 right-0 p-4 flex justify-between items-center z-50">
        <button 
          className="p-2.5 bg-white/90 dark:bg-gray-800/90 backdrop-blur shadow-lg rounded-full text-gray-800 dark:text-white"
          onClick={() => setCurrentPage('home')}
        >
          <ChevronLeft size={24} />
        </button>
        <div className="flex gap-2">
          <button className="p-2.5 bg-white/90 dark:bg-gray-800/90 backdrop-blur shadow-lg rounded-full text-gray-800 dark:text-white">
            <Share2 size={20} />
          </button>
          <button className="p-2.5 bg-white/90 dark:bg-gray-800/90 backdrop-blur shadow-lg rounded-full text-gray-800 dark:text-white">
            <Heart size={20} />
          </button>
        </div>
      </div>

      {/* Main Image */}
      <div className="h-96 bg-[#F9FAFB] dark:bg-gray-800 flex items-center justify-center text-[180px] relative overflow-hidden">
         {renderImage()}
         <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-1.5">
            {[1,2,3].map(i => (
               <div key={i} className={`h-1.5 rounded-full ${i === 1 ? 'w-6 bg-[#E11145]' : 'w-1.5 bg-gray-300 dark:bg-gray-600'}`} />
            ))}
         </div>
      </div>

      <div className="px-6 -mt-8 relative z-10">
        <div className="bg-white dark:bg-gray-800 rounded-[32px] p-6 shadow-[0_-8px_24px_rgba(0,0,0,0.05)] border border-gray-50 dark:border-gray-700">
           <div className="flex items-center gap-2 mb-2">
              <span className="bg-pink-50 dark:bg-pink-900/20 text-[#E11145] text-[10px] font-bold px-2.5 py-1 rounded-lg uppercase tracking-wider">{selectedProduct.brand}</span>
              <span className="bg-green-50 dark:bg-green-900/20 text-[#4CAF50] text-[10px] font-bold px-2.5 py-1 rounded-lg">FREESHIP</span>
           </div>

           <h1 className="text-2xl font-header font-bold text-gray-800 dark:text-white mb-2 leading-tight">
             {selectedProduct.name}
           </h1>

           <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-1 text-yellow-400">
                 <Star size={16} fill="currentColor" />
                 <span className="text-sm font-bold text-gray-800 dark:text-gray-200">{selectedProduct.rating}</span>
              </div>
              <div className="w-1 h-1 bg-gray-300 dark:bg-gray-600 rounded-full"></div>
              <span className="text-sm text-gray-500 dark:text-gray-400">{selectedProduct.reviewCount} đánh giá</span>
           </div>

           <div className="flex items-center justify-between mb-8 bg-pink-50/50 dark:bg-pink-900/10 p-4 rounded-2xl">
              <div>
                 <div className="text-sm text-gray-400 dark:text-gray-500 line-through">{formatPrice(selectedProduct.originalPrice)}</div>
                 <div className="text-3xl font-price font-bold text-[#E11145]">{formatPrice(selectedProduct.salePrice)}</div>
              </div>
              <div className="bg-[#E11145] text-white px-4 py-2 rounded-2xl text-sm font-bold shadow-lg">
                 Tiết kiệm {formatPrice(selectedProduct.originalPrice - selectedProduct.salePrice)}
              </div>
           </div>

           {/* Store Info */}
           <div className="mb-8 space-y-4">
              <div className="flex items-start gap-4 cursor-pointer hover:opacity-80 transition-opacity">
                 <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-2xl text-[#2196F3]">
                    <MapPin size={22} />
                 </div>
                 <div className="flex-1">
                    <h4 className="font-bold text-gray-800 dark:text-white text-sm">{selectedProduct.store.name}</h4>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5 line-clamp-1">{selectedProduct.store.address}</p>
                    <div className="flex items-center gap-2 mt-2">
                       <span className="text-[10px] font-bold bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 px-2 py-0.5 rounded-full">🚶 {selectedProduct.store.distance}km - 10 phút</span>
                    </div>
                 </div>
                 <ChevronRight size={20} className="text-gray-300 dark:text-gray-600" />
              </div>
              <div className="flex items-center gap-4">
                 <div className="bg-red-50 dark:bg-red-900/20 p-3 rounded-2xl text-[#FF5252]">
                    <Clock size={22} />
                 </div>
                 <div>
                    <h4 className="font-bold text-gray-800 dark:text-white text-sm">Thời hạn deal</h4>
                    <p className="text-xs text-[#FF5252] font-bold mt-0.5">Còn 2 ngày 5 giờ</p>
                 </div>
              </div>
              <div className="flex items-center gap-4">
                 <div className="bg-green-50 dark:bg-green-900/20 p-3 rounded-2xl text-[#4CAF50]">
                    <ShieldCheck size={22} />
                 </div>
                 <div>
                    <h4 className="font-bold text-gray-800 dark:text-white text-sm">Tình trạng kho</h4>
                    <p className={`text-xs font-bold mt-0.5 ${selectedProduct.stock < 10 ? 'text-[#FF5252]' : 'text-[#4CAF50]'}`}>
                      {selectedProduct.stock < 10 ? `⚠️ Chỉ còn ${selectedProduct.stock} sản phẩm!` : `✅ Còn hàng (${selectedProduct.stock})`}
                    </p>
                 </div>
              </div>
           </div>

           {/* Tabs */}
           <div className="border-b border-gray-100 dark:border-gray-700 flex gap-8 mb-4">
              {['desc', 'review', 'similar'].map(t => (
                 <button 
                  key={t}
                  onClick={() => setActiveTab(t)}
                  className={`pb-3 text-sm font-bold transition-all relative ${activeTab === t ? 'text-[#E11145]' : 'text-gray-400 dark:text-gray-500'}`}
                 >
                   {t === 'desc' ? 'Mô tả' : t === 'review' ? 'Đánh giá' : 'Deal tương tự'}
                   {activeTab === t && <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#E11145] rounded-full" />}
                 </button>
              ))}
           </div>
           
           <div className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed min-h-[100px] mb-8">
             {activeTab === 'desc' && (
               <p>{selectedProduct.description}</p>
             )}
             {activeTab === 'review' && (
               <div className="flex items-center justify-center py-8 text-gray-400 dark:text-gray-600 italic">Chưa có đánh giá chi tiết cho sản phẩm này</div>
             )}
             {activeTab === 'similar' && (
               <div className="flex items-center justify-center py-8 text-gray-400 dark:text-gray-600 italic">Hệ thống đang tìm kiếm deal tương tự...</div>
             )}
           </div>
        </div>
      </div>

      {/* Floating Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 p-6 bg-white/95 dark:bg-gray-800/95 backdrop-blur-xl border-t border-gray-100 dark:border-gray-700 z-50 flex items-center gap-4">
        <div className="flex items-center bg-gray-100 dark:bg-gray-700 p-1.5 rounded-2xl">
          <button onClick={() => setQty(q => Math.max(1, q - 1))} className="p-2.5 bg-white dark:bg-gray-600 text-gray-800 dark:text-white rounded-xl shadow-sm"><Minus size={18} /></button>
          <span className="w-10 text-center font-bold text-lg dark:text-white">{qty}</span>
          <button onClick={() => setQty(q => q + 1)} className="p-2.5 bg-white dark:bg-gray-600 text-gray-800 dark:text-white rounded-xl shadow-sm"><Plus size={18} /></button>
        </div>
        <button 
          className="flex-1 bg-gradient-to-r from-[#E11145] to-[#8A1F96] text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 shadow-lg active:scale-95 transition-all"
          onClick={() => {
            addToCart(selectedProduct, qty);
            setCurrentPage('shopping');
          }}
        >
          <ShoppingCart size={20} />
          Mua Ngay
        </button>
      </div>
    </div>
  );
};
