
import React, { useMemo, useState, useEffect } from 'react';
import { Search as SearchIcon, X, SlidersHorizontal, Star, Zap, MapPin, ChevronRight, History } from 'lucide-react';
import { useApp } from '../AppContext';
import { ProductCard } from '../components/ProductCard';
import { SkeletonProductCard } from '../components/SkeletonCard';
import { categories } from '../mockData';

export const SearchPage: React.FC = () => {
  const { products, stores, searchQuery, setSearchQuery, setSelectedStore, setCurrentPage } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    if (searchQuery || selectedCategory) {
      setIsSearching(true);
      const timer = setTimeout(() => setIsSearching(false), 800);
      return () => clearTimeout(timer);
    }
  }, [searchQuery, selectedCategory]);

  const filteredProducts = useMemo(() => {
    let list = products;
    if (searchQuery) {
      list = list.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
        p.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    if (selectedCategory) {
      list = list.filter(p => p.category === selectedCategory);
    }
    return list;
  }, [products, searchQuery, selectedCategory]);

  const suggestions = [
    "Sữa Vinamilk", "Dầu ăn Simply", "Coca Cola", "Gạo ST25", "Nước tương"
  ];

  const recentSearches = [
    "Mì Hảo Hảo", "Nước rửa chén", "Gạo thơm"
  ];

  const handleStoreClick = (storeId: number) => {
    const store = stores.find(s => s.id === storeId);
    if (store) {
      setSelectedStore(store);
      setCurrentPage('store-detail');
    }
  };

  return (
    <div className="pb-24 dark:bg-gray-900 transition-colors min-h-screen">
      <div className="p-6">
        {/* Initial view when no search or category is active */}
        {!searchQuery && !selectedCategory && (
          <div className="animate-fade-in">
            {/* Top Brands - Horizontally Scrollable */}
            <h2 className="text-lg font-header font-bold text-gray-800 dark:text-gray-100 mb-4">Thương hiệu hàng đầu</h2>
            <div className="flex gap-4 overflow-x-auto no-scrollbar pb-6 mb-2">
               {stores.map(store => (
                 <button 
                  key={store.id} 
                  onClick={() => handleStoreClick(store.id)}
                  className="flex flex-col items-center gap-3 min-w-[100px] group"
                 >
                    <div className="w-16 h-16 bg-white dark:bg-gray-800 rounded-2xl flex items-center justify-center p-2 shadow-sm border border-gray-100 dark:border-gray-700 group-hover:scale-110 group-hover:shadow-md transition-all overflow-hidden">
                       <img src={store.logo} className="w-full h-full object-contain" alt={store.name} />
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-tighter text-gray-800 dark:text-gray-300 text-center">{store.name}</span>
                 </button>
               ))}
            </div>

            {/* Popular Searches */}
            <h2 className="text-lg font-header font-bold text-gray-800 dark:text-gray-100 mb-4">Gợi ý cho bạn</h2>
            <div className="flex flex-wrap gap-2 mb-8">
              {suggestions.map(s => (
                <button 
                  key={s} 
                  onClick={() => setSearchQuery(s)}
                  className="px-4 py-2 bg-white dark:bg-gray-800 rounded-full text-xs font-bold text-gray-600 dark:text-gray-400 border border-gray-100 dark:border-gray-700 shadow-sm hover:border-[#FF6B35] transition-colors"
                >
                  {s}
                </button>
              ))}
            </div>

            {/* Recent Searches */}
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-header font-bold text-gray-800 dark:text-gray-100">Lịch sử tìm kiếm</h2>
              <button className="text-[10px] text-gray-400 dark:text-gray-600 font-bold uppercase">Xóa hết</button>
            </div>
            <div className="space-y-2 mb-8">
               {recentSearches.map(item => (
                 <button 
                  key={item} 
                  onClick={() => setSearchQuery(item)}
                  className="w-full flex items-center gap-3 py-3 px-4 bg-gray-50/50 dark:bg-gray-800/50 rounded-2xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                 >
                    <History size={16} className="text-gray-400 dark:text-gray-600" />
                    <span className="text-sm text-gray-600 dark:text-gray-400 font-medium">{item}</span>
                    <X size={14} className="ml-auto text-gray-300 dark:text-gray-700" />
                 </button>
               ))}
            </div>

            {/* Category Picker */}
            <h2 className="text-lg font-header font-bold text-gray-800 dark:text-gray-100 mb-4">Danh mục phổ biến</h2>
            <div className="grid grid-cols-4 gap-4 mb-8">
              {categories.map(cat => (
                <button 
                  key={cat.id} 
                  onClick={() => setSelectedCategory(cat.id)}
                  className="flex flex-col items-center gap-2 group"
                >
                  <div className="w-16 h-16 bg-white dark:bg-gray-800 rounded-[22px] flex items-center justify-center text-xl shadow-sm border border-gray-100 dark:border-gray-700 group-hover:scale-110 transition-transform">
                    {cat.icon}
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-tighter text-gray-500 dark:text-gray-600 whitespace-nowrap">{cat.name}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Results view */}
        {(searchQuery || selectedCategory) && (
          <div className="space-y-4 animate-fade-in">
             <div className="flex items-center justify-between">
                <div>
                   <h2 className="text-lg font-header font-bold text-gray-800 dark:text-gray-100">
                     {selectedCategory ? categories.find(c => c.id === selectedCategory)?.name : 'Kết quả tìm kiếm'}
                   </h2>
                   <p className="text-xs text-gray-400 dark:text-gray-500">
                     {isSearching ? 'Đang tìm kiếm...' : `Tìm thấy ${filteredProducts.length} deals hời`}
                   </p>
                </div>
                <div className="flex gap-2">
                   {(searchQuery || selectedCategory) && (
                     <button 
                      onClick={() => { setSearchQuery(''); setSelectedCategory(null); }}
                      className="p-2 bg-gray-100 dark:bg-gray-700 rounded-xl text-gray-400 dark:text-gray-500"
                     >
                       <X size={18} />
                     </button>
                   )}
                   <button className="flex items-center gap-1 text-sm font-bold text-[#FF6B35] bg-orange-50 dark:bg-orange-900/20 px-3 py-1.5 rounded-xl">
                      <SlidersHorizontal size={14} /> Lọc
                   </button>
                </div>
             </div>

             <div className="grid grid-cols-2 gap-4">
               {isSearching ? (
                 Array.from({ length: 6 }).map((_, idx) => (
                   <SkeletonProductCard key={idx} />
                 ))
               ) : (
                 filteredProducts.map(p => (
                   <ProductCard key={p.id} product={p} />
                 ))
               )}
             </div>

             {!isSearching && filteredProducts.length === 0 && (
               <div className="flex flex-col items-center justify-center py-20 text-center px-10">
                  <div className="text-6xl mb-4">🔍</div>
                  <h3 className="font-header font-bold text-gray-800 dark:text-gray-200 mb-2">Không có deals phù hợp</h3>
                  <p className="text-xs text-gray-400 dark:text-gray-500">Thử đổi từ khóa hoặc bộ lọc để tìm kiếm deals mới nhé.</p>
               </div>
             )}
          </div>
        )}
      </div>
    </div>
  );
};
