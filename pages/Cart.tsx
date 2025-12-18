
import React, { useMemo, useState } from 'react';
import { Trash2, MapPin, Plus, Minus, CreditCard, Gift, TrendingUp, Star, Save, Zap, CheckCircle2, Mail, Phone, ListChecks, Sparkles } from 'lucide-react';
import { useApp } from '../AppContext';
import { CartItem } from '../types';

export const Cart: React.FC = () => {
  const { cart, setCurrentPage, updateCartQuantity, removeFromCart, saveCartToHistory, user, setCheckoutData } = useApp();
  const [phone, setPhone] = useState(user.phone);
  const [email, setEmail] = useState(user.email);

  const groupedByStore = useMemo(() => {
    const groups: { [key: string]: CartItem[] } = {};
    cart.items.forEach(item => {
      const storeName = item.product.store.name;
      if (!groups[storeName]) groups[storeName] = [];
      groups[storeName].push(item);
    });
    return groups;
  }, [cart.items]);

  const formatPrice = (p: number) => new Intl.NumberFormat('vi-VN').format(p) + 'đ';

  const freeShipThreshold = 200000;
  const progress = Math.min((cart.subtotal / freeShipThreshold) * 100, 100);
  const isFreeShip = cart.subtotal >= freeShipThreshold;
  const totalSavings = cart.discount + cart.pointsDiscount;

  if (cart.items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-8 text-center py-20 animate-fade-in">
        <div className="w-32 h-32 bg-pink-50 dark:bg-pink-900/10 rounded-full flex items-center justify-center text-6xl mb-6">🛒</div>
        <h2 className="text-xl font-header font-bold text-gray-800 dark:text-gray-100 mb-2">Giỏ hàng trống</h2>
        <p className="text-gray-400 dark:text-gray-500 text-sm mb-8 px-6">Bạn chưa thêm món đồ FMCG nào. Bắt đầu đi chợ ngay!</p>
        <div className="flex flex-col gap-3 w-full max-w-xs">
          <button 
            onClick={() => setCurrentPage('products')}
            className="bg-gradient-to-r from-[#E11145] to-[#8A1F96] text-white px-8 py-4 rounded-2xl font-bold shadow-lg"
          >
            Duyệt sản phẩm
          </button>
          <button 
            onClick={() => setCurrentPage('cart-history')}
            className="bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-300 px-8 py-4 rounded-2xl font-bold"
          >
            Lịch sử giỏ hàng
          </button>
        </div>
      </div>
    );
  }

  const handleCheckout = () => {
    if (!email || !email.includes('@')) {
       alert("Vui lòng nhập email hợp lệ để nhận xác nhận đơn hàng.");
       return;
    }
    setCheckoutData({ phone, email });
    setCurrentPage('checkout-time');
  };

  const handleSaveAsPlan = () => {
    const title = prompt("Nhập tên kế hoạch mua sắm (ví dụ: Đi chợ Tết, Sinh nhật...):");
    if (title) {
      saveCartToHistory('saved');
      alert(`Đã lưu giỏ hàng vào kế hoạch: ${title}`);
      setCurrentPage('shopping-plans');
    }
  };

  return (
    <div className="animate-fade-in">
      <div className="space-y-4">
        {/* Dynamic Savings Header */}
        <div className="bg-gradient-to-br from-[#1A1A1A] to-[#434343] rounded-[32px] p-6 text-white shadow-2xl relative overflow-hidden">
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-2">
              <Zap size={14} fill="currentColor" className="text-yellow-400" />
              <span className="text-[10px] font-black uppercase tracking-widest text-yellow-400">Tiết kiệm tối đa</span>
            </div>
            <div className="flex justify-between items-end">
              <div>
                <p className="text-xs opacity-70">Tổng tiết kiệm Deal</p>
                <div className="text-4xl font-price font-black tracking-tighter mt-1">{formatPrice(totalSavings)}</div>
              </div>
              <div className="bg-white/10 backdrop-blur-md px-3 py-2 rounded-2xl border border-white/10 flex items-center gap-2">
                <Sparkles size={16} className="text-yellow-400" />
                <span className="text-[10px] font-bold">Hạng {user.membershipTier}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Freeship Progress */}
        <div className="bg-white dark:bg-gray-800 rounded-[32px] p-6 shadow-sm border border-gray-100 dark:border-gray-700">
           <div className="flex justify-between items-center mb-4">
              <div className="flex items-center gap-3">
                 <div className={`p-2.5 rounded-2xl ${isFreeShip ? 'bg-green-50 text-green-600' : 'bg-pink-50 text-[#E11145]'}`}>
                   {isFreeShip ? <CheckCircle2 size={20} /> : <Gift size={20} />}
                 </div>
                 <div>
                    <h4 className="text-xs font-black text-gray-800 dark:text-gray-200 uppercase">Vận chuyển</h4>
                    <p className="text-[10px] text-gray-400 font-bold">{isFreeShip ? 'Đã được Freeship!' : `Thiếu ${formatPrice(freeShipThreshold - cart.subtotal)} nữa`}</p>
                 </div>
              </div>
           </div>
           <div className="relative h-4 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden mb-2">
              <div className={`h-full transition-all duration-1000 ${isFreeShip ? 'bg-green-500' : 'bg-[#E11145]'}`} style={{ width: `${progress}%` }} />
           </div>
        </div>

        {/* Store Groups */}
        {(Object.entries(groupedByStore) as [string, CartItem[]][]).map(([storeName, items]) => (
          <div key={storeName} className="bg-white dark:bg-gray-800 rounded-[32px] p-6 shadow-sm border border-gray-100 dark:border-gray-700">
            <div className="flex items-center justify-between mb-5 pb-4 border-b border-gray-50 dark:border-gray-700">
               <div className="flex items-center gap-2">
                 <MapPin size={18} className="text-[#E11145]" />
                 <span className="font-black text-gray-800 dark:text-gray-100 text-sm">{storeName}</span>
               </div>
               <span className="text-[10px] text-gray-400 font-bold uppercase">{items.length} món</span>
            </div>
            <div className="space-y-6">
              {items.map(item => (
                <div key={item.id} className="flex gap-4">
                  <div className="w-16 h-16 bg-gray-50 dark:bg-gray-700 rounded-2xl flex items-center justify-center text-3xl overflow-hidden border border-gray-50 dark:border-gray-600">
                    {item.product.image.startsWith('http') ? <img src={item.product.image} className="w-full h-full object-contain p-2" /> : item.product.image}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-black text-gray-800 dark:text-white truncate">{item.product.name}</h3>
                    <div className="flex items-center justify-between mt-2">
                       <div className="flex items-center bg-gray-100 dark:bg-gray-700 p-1 rounded-xl">
                          <button onClick={() => updateCartQuantity(item.id, -1)} className="p-1 bg-white dark:bg-gray-600 rounded-lg"><Minus size={10} /></button>
                          <span className="w-8 text-center text-xs font-black dark:text-white">{item.quantity}</span>
                          <button onClick={() => updateCartQuantity(item.id, 1)} className="p-1 bg-white dark:bg-gray-600 rounded-lg"><Plus size={10} /></button>
                       </div>
                       <span className="text-sm font-black text-[#E11145] font-price">{formatPrice(item.product.salePrice * item.quantity)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Payment Summary */}
        <div className="bg-white dark:bg-gray-800 rounded-[40px] p-8 shadow-xl border border-gray-100 dark:border-gray-700 space-y-4 mb-32">
           <div className="flex justify-between items-center pt-2">
              <span className="font-header font-black text-gray-800 dark:text-white text-sm uppercase tracking-tighter">Tổng thanh toán</span>
              <span className="text-3xl font-price font-black text-[#E11145] tracking-tighter">
                {formatPrice(cart.total + (isFreeShip ? 0 : 25000))}
              </span>
           </div>
        </div>
      </div>

      {/* Modern Floating Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 p-6 bg-white/80 dark:bg-gray-800/80 backdrop-blur-2xl border-t border-gray-100 dark:border-gray-700 flex gap-3 z-40 shadow-[0_-10px_40px_rgba(0,0,0,0.08)]">
        <button 
          onClick={() => { saveCartToHistory('saved'); alert("Đã lưu giỏ hàng!"); }}
          className="p-4 bg-gray-100 dark:bg-gray-700 text-gray-500 rounded-[24px] active:scale-95 transition-all"
          title="Lưu giỏ hàng"
        >
          <Save size={24} />
        </button>
        <button 
          onClick={handleSaveAsPlan}
          className="p-4 bg-blue-50 dark:bg-blue-900/20 text-blue-600 rounded-[24px] active:scale-95 transition-all"
          title="Lưu thành kế hoạch"
        >
          <ListChecks size={24} />
        </button>
        <button 
          onClick={handleCheckout}
          className="flex-1 bg-gradient-to-r from-[#E11145] to-[#8A1F96] text-white py-4 rounded-[24px] font-black uppercase tracking-widest flex items-center justify-center gap-3 shadow-xl active:scale-95 transition-all"
        >
          <CreditCard size={20} />
          XÁC NHẬN ĐẶT DEAL
        </button>
      </div>
    </div>
  );
};
