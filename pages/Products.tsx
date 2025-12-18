
import React, { useState, useMemo } from 'react';
import { ChevronRight, Filter, LayoutGrid, List, Search, Map as MapIcon } from 'lucide-react';
import { useApp } from '../AppContext';
import { categories } from '../mockData';
import { ProductCard } from '../components/ProductCard';

export const Products: React.FC = () => {
  const { products, selectedCategory, setSelectedCategory, setCurrentPage } = useApp();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const filteredProducts = useMemo(() => {
    if (selectedCategory === 'all') return products;
    return products.filter(p => p.category === selectedCategory);
  }, [products, selectedCategory]);

  return (
    <div className="pb-24 dark:bg-gray-900 min-h-screen relative">
      <div className="bg-white dark:bg-gray-800 p-4 pt-12 sticky top-0 z-40 border-b border-gray-50 dark:border-gray-700">
         <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-header font-bold dark:text-white">Kệ hàng</h1>
            <div className="flex bg-gray-100 dark:bg-gray-700 p-1 rounded-xl">
               <button 
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg ${viewMode === 'grid' ? 'bg-white dark:bg-gray-600 text-[#E11145] shadow-sm' : 'text-gray-400'}`}
               >
                 <LayoutGrid size={18} />
               </button>
               <button 
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg ${viewMode === 'list' ? 'bg-white dark:bg-gray-600 text-[#E11145] shadow-sm' : 'text-gray-400'}`}
               >
                 <List size={18} />
               </button>
            </div>
         </div>

         {/* Categories Scroller */}
         <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
            <button 
              onClick={() => setSelectedCategory('all')}
              className={`px-5 py-2.5 rounded-2xl text-xs font-bold whitespace-nowrap transition-all border-2 ${selectedCategory === 'all' ? 'border-[#E11145] bg-pink-50 text-[#E11145] dark:bg-pink-900/20' : 'border-gray-50 text-gray-400 dark:border-gray-700 dark:text-gray-500'}`}
            >
              Tất cả
            </button>
            {categories.map(cat => (
              <button 
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-5 py-2.5 rounded-2xl text-xs font-bold whitespace-nowrap transition-all border-2 flex items-center gap-2 ${selectedCategory === cat.id ? 'border-[#E11145] bg-pink-50 text-[#E11145] dark:bg-pink-900/20' : 'border-gray-50 text-gray-400 dark:border-gray-700 dark:text-gray-500'}`}
              >
                <span>{cat.icon}</span>
                {cat.name}
              </button>
            ))}
         </div>
      </div>

      <div className="p-4">
        <div className="flex justify-between items-center mb-4">
           <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Hiển thị {filteredProducts.length} sản phẩm</span>
           <button className="flex items-center gap-2 text-xs font-bold text-gray-600 dark:text-gray-400">
              <Filter size={14} /> Sắp xếp
           </button>
        </div>

        {viewMode === 'grid' ? (
          <div className="grid grid-cols-2 gap-4">
            {filteredProducts.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {filteredProducts.map(p => (
              <ProductCard key={p.id} product={p} horizontal />
            ))}
          </div>
        )}

        {filteredProducts.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-center">
             <div className="w-20 h-20 bg-gray-50 dark:bg-gray-800 rounded-full flex items-center justify-center text-3xl mb-4">📦</div>
             <p className="text-sm text-gray-400 font-medium">Danh mục này hiện đang cập nhật sản phẩm.</p>
          </div>
        )}
      </div>

      {/* Floating Map Button (Airbnb style) */}
      <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-40">
        <button 
          onClick={() => setCurrentPage('explore-map')}
          className="bg-[#1A1A1A] hover:bg-black text-white px-6 py-3 rounded-full font-bold text-sm shadow-2xl flex items-center gap-2 active:scale-95 transition-all"
        >
          <MapIcon size={18} />
          Bản đồ
        </button>
      </div>
    </div>
  );
};
