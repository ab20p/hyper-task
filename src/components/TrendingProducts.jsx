import React, { useState, useEffect } from 'react';
import { Heart, Minus, Plus, Star } from 'lucide-react';

const TrendingProducts = () => {
  const [products, setProducts] = useState([]);
  const [activeTab, setActiveTab] = useState('ALL');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch('https://api.khusindia.com/rest/api/product');
        const data = await response.json();
        setProducts(data.result.data.result);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };
    fetchProducts();
  }, []);

  const tabs = ['ALL', 'FRUITS & VEGES', 'JUICES'];

  const expandedProducts =
    products.length > 0
      ? Array.from({ length: 10 }, (_, i) => products[i % products.length])
      : [];

  return (
    <section className="w-full py-8 md:py-12 px-4 md:px-12 bg-white">
      <div className="max-w-[1280px] mx-auto">

        {/* Header + Tabs */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 md:gap-6 mb-6 md:mb-10">
          <h2 className="text-2xl md:text-3xl font-normal text-slate-700">
            Trending Products
          </h2>

          {/* Scrollable tabs on mobile */}
          <div className="flex gap-6 overflow-x-auto no-scrollbar">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`text-xs md:text-sm font-bold tracking-wider transition-all pb-3 relative whitespace-nowrap ${
                  activeTab === tab
                    ? 'text-slate-900'
                    : 'text-slate-400 hover:text-slate-600'
                }`}
              >
                {tab}
                {activeTab === tab && (
                  <div className="absolute bottom-0 left-0 w-full h-[3px] bg-orange-400 rounded-full" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
          {expandedProducts.map((product) => (
            <div
              key={product.id}
              className="
                relative bg-white border border-gray-100
                rounded-2xl px-2 pb-4
                shadow-sm md:hover:shadow-xl
                md:hover:-translate-y-1
                transition-all duration-300
              "
            >
              {/* Top Row */}
              <div className="flex justify-between items-start mb-3">
                <span className="bg-[#86BC42] text-white text-[10px] font-bold px-2 py-1 rounded-md">
                  -{product.price.discount_percentage}%
                </span>
                <button className="p-1.5 rounded-full border border-gray-100 text-slate-400 shadow-sm">
                  <Heart size={16} />
                </button>
              </div>

              {/* Image */}
              <div className="h-32 md:h-40 w-full flex items-center justify-center mb-4 bg-[#F9F9F9] rounded-2xl overflow-hidden">
                <img
                  src={product.images[0]}
                  alt={product.product_name}
                  className="max-h-28 md:max-h-32 object-contain md:group-hover:scale-110 transition-transform duration-500"
                />
              </div>

              {/* Info */}
              <div className="space-y-2">
                <h3 className="text-slate-700 font-bold text-sm md:text-lg leading-tight line-clamp-2 min-h-[40px]">
                  {product.product_name}
                </h3>

                <div className="flex items-center gap-3 text-slate-400 text-[10px] md:text-xs font-bold">
                  <span>{product.quantity} UNIT</span>
                  <div className="flex items-center gap-1">
                    <Star size={12} className="fill-yellow-400 text-yellow-400" />
                    <span className="text-slate-600">5</span>
                  </div>
                </div>

                <span className="text-lg md:text-2xl font-bold text-slate-800">
                  ${product.price.actual_price}
                </span>

                {/* Actions */}
                <div className="flex items-center justify-between pt-3">
                  
                    <div className="flex items-center">
                      <button className="p-1 text-slate-400 border border-gray-300 rounded-md">
                        <Minus size={12} />
                      </button>
                      <span className="px-2 text-xs md:text-sm font-bold">
                        1
                      </span>
                      <button className="p-1 text-slate-400 border border-gray-300 rounded-md">
                        <Plus size={12} />
                      </button>
                    </div>

                    <button className="text-slate-500 text-md md:text-lg font-regular">
                      Add to Cart
                    </button>
                  </div>
                
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default TrendingProducts;
