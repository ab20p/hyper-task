import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const categories = [
  { id: 1, name: 'Home & Living', icon: '/images/home.png' },
  { id: 2, name: 'Grocery', icon: '/images/grocery.png' },
  { id: 3, name: 'Daily Spices', icon: '/images/spice.png' },
  { id: 4, name: 'Household', icon: '/images/household.png' },
  { id: 5, name: 'Personal Care', icon: '/images/personal.png' },
  { id: 6, name: 'Baby & Kids', icon: '/images/kids.png' },
];

const Types = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const itemsToShow = 4;
  const maxIndex = categories.length - itemsToShow;

  const nextSlide = () => {
    if (currentIndex < maxIndex) setCurrentIndex((prev) => prev + 1);
  };

  const prevSlide = () => {
    if (currentIndex > 0) setCurrentIndex((prev) => prev - 1);
  };

  return (
    <section className="w-full py-8 md:py-10 px-4 md:px-12 bg-white">
      
      {/* Header */}
      <div className="max-w-[1440px] mx-auto flex items-center justify-between mb-6 md:mb-8">
        <h2 className="text-xl md:text-3xl font-semibold text-gray-700">
          Category
        </h2>

        {/* Desktop Controls */}
        <div className="hidden md:flex items-center gap-4">
          <button className="text-sm font-medium text-gray-500 hover:text-gray-800">
            View All Categories →
          </button>

          <div className="flex gap-2">
            <button
              onClick={prevSlide}
              disabled={currentIndex === 0}
              className={`p-2 rounded-lg transition ${
                currentIndex === 0
                  ? 'bg-gray-50 text-gray-300'
                  : 'bg-white text-gray-600 hover:bg-yellow-500'
              }`}
            >
              <ChevronLeft size={20} />
            </button>

            <button
              onClick={nextSlide}
              disabled={currentIndex >= maxIndex}
              className={`p-2 rounded-lg transition ${
                currentIndex >= maxIndex
                  ? 'bg-gray-50 text-gray-300'
                  : 'bg-white text-gray-600 hover:bg-yellow-500'
              }`}
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Slider */}
      <div className="max-w-[1440px] mx-auto overflow-x-auto md:overflow-hidden no-scrollbar">
        <div
          className="
            flex gap-4 md:gap-6
            snap-x snap-mandatory
            md:snap-none
            transition-transform duration-500 ease-in-out
          "
          style={{
            transform:
              window.innerWidth >= 768
                ? `translateX(-${currentIndex * (100 / itemsToShow)}%)`
                : 'none',
          }}
        >
          {categories.map((cat) => (
            <div
              key={cat.id}
              className="
                snap-center
                min-w-[85%] sm:min-w-[70%]
                md:min-w-[calc(25%-18px)]
                min-h-[240px] md:min-h-[300px]
                bg-white rounded-3xl p-8 md:p-10
                flex flex-col items-center justify-center gap-5
                shadow-[0_8px_30px_rgba(0,0,0,0.06)]
                border border-gray-50
                cursor-pointer
                transition-all duration-300 ease-out
                hover:shadow-xl hover:-translate-y-2
                group
              "
            >
              <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                <img
                  src={cat.icon}
                  alt={cat.name}
                  className="w-full h-full object-contain"
                />
              </div>

              <span className="text-base md:text-lg font-bold text-gray-800 text-center whitespace-nowrap">
                {cat.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Types;
