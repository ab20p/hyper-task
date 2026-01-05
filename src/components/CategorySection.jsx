import React from 'react';

const categories = [
  { id: 1, name: 'Home & Living', img: '/images/cat1.png' },
  { id: 2, name: 'Grocery', img: '/images/cat2.png' },
  { id: 3, name: 'Daily Spices', img: '/images/cat3.png' },
  { id: 4, name: 'Category 4', img: '/images/cat4.png' },
  { id: 5, name: 'Category 5', img: '/images/cat5.png' },
  { id: 6, name: 'Baby & Kids', img: '/images/cat6.png' },
];

const CategorySection = () => {
  return (
    <section className="w-full py-6 md:py-8 px-4 md:px-10 bg-white lg:mt-10">
      
      {/* Scroll container */}
      <div
        className="
          flex gap-4 overflow-x-auto pb-4
          snap-x snap-mandatory
          no-scrollbar
          md:grid md:grid-cols-6 md:gap-6
          max-w-[900px] mx-auto
        "
      >
        {categories.map((cat) => (
          <div
            key={cat.id}
            className="
              flex flex-col items-center gap-2
              min-w-[90px] sm:min-w-[110px]
              snap-center
              cursor-pointer
            "
          >
            {/* Image */}
            <div
              className="
                w-24 h-24 sm:w-28 sm:h-28
                md:w-32 md:h-32
                rounded-3xl overflow-hidden
                shadow-[0_8px_24px_rgba(0,0,0,0.12)]
              "
            >
              <img
                src={cat.img}
                alt={cat.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Text */}
            <span className="text-[#556B8D] font-semibold text-xs sm:text-sm md:text-base text-center whitespace-nowrap">
              {cat.name}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CategorySection;
