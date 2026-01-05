import React, { useState, useEffect } from "react";
import { ProductCard } from "../utils/ProductCard";
import {
  Heart,
  Minus,
  Plus,
  Star,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const BestSellingProducts = () => {
  const [products, setProducts] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  const totalDisplayItems = 10;

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch(
          "https://api.khusindia.com/rest/api/product"
        );
        const data = await response.json();
        setProducts(data.result.data.result);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };
    fetchProducts();
  }, []);

  const expandedProducts =
    products.length > 0
      ? Array.from({ length: totalDisplayItems }, (_, i) => products[i % products.length])
      : [];

  // Desktop slider logic (4 items)
  const itemsToShowDesktop = 4;
  const maxIndex = Math.max(0, expandedProducts.length - itemsToShowDesktop);

  const nextSlide = () => setCurrentIndex((p) => Math.min(p + 1, maxIndex));
  const prevSlide = () => setCurrentIndex((p) => Math.max(p - 1, 0));

  return (
    <section className="w-full py-12 px-4 md:px-12 bg-white">
      <div className="max-w-[1440px] mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl md:text-3xl font-medium text-slate-700">
            Best Selling products
          </h2>

          {/* Desktop Controls */}
          <div className="hidden md:flex items-center gap-4">
            <button className="text-sm font-medium text-slate-500 hover:text-slate-800">
              View All Categories →
            </button>

            <button
              onClick={prevSlide}
              disabled={currentIndex === 0}
              className={`p-2 rounded-md ${
                currentIndex === 0
                  ? "bg-gray-100 text-gray-300"
                  : "bg-[#94BFFF] text-white hover:bg-blue-400"
              }`}
            >
              <ChevronLeft size={20} />
            </button>

            <button
              onClick={nextSlide}
              disabled={currentIndex >= maxIndex}
              className={`p-2 rounded-md ${
                currentIndex >= maxIndex
                  ? "bg-gray-100 text-gray-300"
                  : "bg-[#2B7FFF] text-white hover:bg-blue-700"
              }`}
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* MOBILE: Horizontal Scroll */}
        <div className="md:hidden flex gap-4 overflow-x-auto no-scrollbar pb-4">
          {expandedProducts.map((product, index) => (
            <ProductCard key={index} product={product} />
          ))}
        </div>

        {/* DESKTOP: Slider */}
        <div className="hidden md:block overflow-hidden">
          <div
            className="flex gap-6 transition-transform duration-500"
            style={{
              transform: `translateX(-${currentIndex * 25}%)`,
            }}
          >
            {expandedProducts.map((product, index) => (
              <div
                key={index}
                className="min-w-[25%]"
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};



export default BestSellingProducts;
