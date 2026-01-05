import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const brands = [
  {
    id: 1,
    name: "Amber Jar",
    description: "Honey best nectar you wish to get",
    image: "/images/new1.jpg",
    bgColor: "bg-[#C5A996]",
  },
  {
    id: 2,
    name: "Amber Jar",
    description: "Honey best nectar you wish to get",
    image: "/images/new2.jpg",
    bgColor: "bg-[#E3F2ED]",
  },
  {
    id: 3,
    name: "Amber Jar",
    description: "Honey best nectar you wish to get",
    image: "/images/new3.jpg",
    bgColor: "bg-[#C5D3B2]",
  },
  {
    id: 4,
    name: "Amber Jar",
    description: "Honey best nectar you wish to get",
    image: "/images/new4.jpg",
    bgColor: "bg-[#C5D3B2]",
  },
  {
    id: 5,
    name: "Amber Jar",
    description: "Honey best nectar you wish to get",
    image: "/images/new5.jpg",
    bgColor: "bg-[#C5D3B2]",
  },
  {
    id: 6,
    name: "Amber Jar",
    description: "Honey best nectar you wish to get",
    image: "/images/new2.jpg",
    bgColor: "bg-[#C5D3B2]",
  },
];

const NewlyArrivedBrands = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const itemsToShow = 3;
  const maxIndex = Math.max(0, brands.length - itemsToShow);

  const nextSlide = () => {
    if (currentIndex < maxIndex) setCurrentIndex((p) => p + 1);
  };

  const prevSlide = () => {
    if (currentIndex > 0) setCurrentIndex((p) => p - 1);
  };

  return (
    <section className="w-full py-8 md:py-12 px-4 md:px-12 bg-white">
      
      {/* Header */}
      <div className="max-w-[1440px] mx-auto flex items-center justify-between mb-6 md:mb-10">
        <h2 className="text-2xl md:text-4xl font-normal text-slate-600">
          Newly Arrived Brands
        </h2>

        {/* Desktop Controls */}
        <div className="hidden md:flex items-center gap-6">
          <button className="text-sm font-medium text-slate-500 hover:text-slate-800">
            View All Categories →
          </button>

          <div className="flex gap-2">
            <button
              onClick={prevSlide}
              disabled={currentIndex === 0}
              className={`p-2.5 rounded-lg transition ${
                currentIndex === 0
                  ? "bg-[#F1F1F1] text-slate-300"
                  : "bg-white text-slate-600 hover:bg-yellow-500"
              }`}
            >
              <ChevronLeft size={24} />
            </button>

            <button
              onClick={nextSlide}
              disabled={currentIndex >= maxIndex}
              className={`p-2.5 rounded-lg transition ${
                currentIndex >= maxIndex
                  ? "bg-[#F1F1F1] text-slate-300"
                  : "bg-white border border-slate-200 text-slate-600 hover:bg-yellow-500 shadow-sm"
              }`}
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      </div>

      {/* Slider */}
      <div className="max-w-[1440px] mx-auto overflow-x-auto md:overflow-hidden no-scrollbar">
        <div
          className="
            flex gap-6 md:gap-8
            snap-x snap-mandatory
            md:snap-none
            transition-transform duration-700 ease-in-out
          "
          style={{
            transform:
              typeof window !== "undefined" && window.innerWidth >= 768
                ? `translateX(-${currentIndex * (100 / itemsToShow)}%)`
                : "none",
          }}
        >
          {brands.map((brand) => (
            <div
              key={brand.id}
              className="
                snap-center
                min-w-[90%] sm:min-w-[75%]
                md:min-w-[calc(33.333%-22px)]
                bg-white rounded-xl p-4
                flex items-center gap-4
                cursor-pointer
                shadow-[0_12px_30px_rgba(15,23,42,0.14)]
              "
            >
              <div
                className={`w-24 h-24 md:w-32 md:h-32 rounded-2xl flex-shrink-0 overflow-hidden ${brand.bgColor}`}
              >
                <img
                  src={brand.image}
                  alt={brand.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex flex-col gap-1">
                <span className="text-slate-400 text-sm font-medium">
                  {brand.name}
                </span>
                <h3 className="text-base md:text-xl font-medium text-slate-600 leading-tight">
                  {brand.description}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewlyArrivedBrands;
