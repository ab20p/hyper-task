import React from "react";
import { ArrowRight } from "lucide-react";
import hero1 from "/images/hero1.png";
import hero2 from "/images/hero2.png";
import hero3 from "/images/hero3.png";

const HeroSection = () => {
  return (
    <section className="w-full py-6 md:py-10 px-4 md:px-0">
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">

        {/* LEFT MAIN HERO */}
        <div className="lg:col-span-7 relative bg-[#E6F3F9] rounded-[1.5rem] md:rounded-[2rem] px-6 py-10 md:p-16 flex flex-col justify-center h-full min-h-[420px] overflow-hidden">

          {/* Content */}
          <div className="relative z-10 max-w-md mx-auto lg:mx-0 text-center lg:text-left">
            <span className="text-[#D4A017] font-serif text-lg md:text-2xl italic mb-3 block">
              100% Natural
            </span>

            <h1 className="text-[#334155] text-3xl sm:text-4xl md:text-6xl font-bold leading-tight mb-4 md:mb-6">
              Fresh Smoothie & <br className="hidden sm:block" /> Summer Juice
            </h1>

            <p className="text-gray-500 text-sm md:text-base mb-6 md:mb-8">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Dignissim massa diam elementum.
            </p>

            <button className="border border-slate-800 text-slate-800 px-6 py-3 rounded-md hover:bg-slate-800 hover:text-white transition-all uppercase text-xs md:text-sm font-semibold tracking-wider">
              Shop Now
            </button>
          </div>

          {/* Hero Image */}
          <img
            src={hero1}
            alt="Smoothie Juice"
            className="
              absolute right-1/2 translate-x-1/2 bottom-[-10px]
              w-[220px] sm:w-[260px]
              md:right-0 md:translate-x-0 md:bottom-[120px] md:w-[280px]
              object-contain rotate-[-5deg]
            "
          />

          {/* Pagination Dots */}
          <div className="absolute bottom-4 md:bottom-10 left-1/2 -translate-x-1/2 flex gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-[#EAB308]" />
            <div className="w-2.5 h-2.5 rounded-full bg-white border" />
            <div className="w-2.5 h-2.5 rounded-full bg-white border" />
          </div>
        </div>

        {/* RIGHT SIDE BANNERS */}
        <div className="flex flex-col gap-4 md:gap-6 h-full lg:col-span-5">

          {/* Banner 1 */}
          <div className="flex-1 bg-[#E9F3E4] rounded-[1.25rem] p-5 flex items-center justify-between">
            <div className="max-w-[150px]">
              <span className="text-xl md:text-2xl font-serif text-slate-800">
                20% Off
              </span>

              <div className="flex items-center gap-2 my-1">
                <div className="h-[1px] w-6 bg-gray-400" />
                <span className="text-[10px] uppercase tracking-[0.2em] text-gray-500">
                  Sale
                </span>
              </div>

              <h3 className="text-lg md:text-xl font-bold text-slate-700 mb-2">
                Fruits & Vegetables
              </h3>

              <a href="#" className="flex items-center gap-1 text-xs text-gray-600 font-medium group">
                Shop Collection
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </div>

            <img
              src={hero3}
              alt="Fruits"
              className="absolute right-0 bottom-[-64px] w-32 sm:w-40 md:w-56 object-contain"
            />
          </div>

          {/* Banner 2 */}
          <div className="flex-1 bg-[#F9ECE7] rounded-[1.25rem] p-5 flex items-center justify-between">
            <div className="max-w-[150px]">
              <span className="text-xl md:text-2xl font-serif text-slate-800">
                15% Off
              </span>

              <div className="flex items-center gap-2 my-1">
                <div className="h-[1px] w-6 bg-gray-400" />
                <span className="text-[10px] uppercase tracking-[0.2em] text-gray-500">
                  Sale
                </span>
              </div>

              <h3 className="text-lg md:text-xl font-bold text-slate-700 mb-2">
                Baked Products
              </h3>

              <a href="#" className="flex items-center gap-1 text-xs text-gray-600 font-medium group">
                Shop Collection
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </div>

            <img
              src={hero2}
              alt="Baked Goods"
              className="w-32 sm:w-40 md:w-56 object-contain absolute right-[10px] bottom-[-350px]"
            />
          </div>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;
