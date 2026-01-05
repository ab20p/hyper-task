import React from 'react';

const OfferBanners = () => {
  const banners = [
    {
      id: 1,
      title: "Luxa Dark Chocolate",
      offer: "Upto 25% Off",
      description: "Very tasty & creamy vanilla flavour creamy muffins.",
      bgColor: "bg-[#FDF0EB]",
      textColor: "text-[#D9A05B]",
      image: "/images/promo2.png",
    },
    {
      id: 2,
      title: "Creamy Muffins",
      offer: "Upto 25% Off",
      description: "Very tasty & creamy vanilla flavour creamy muffins.",
      bgColor: "bg-[#E6F3F9]",
      textColor: "text-[#D9A05B]",
      image: "/images/promo1.png",
    }
  ];

  return (
    <section className="w-full md:mt-16 py-6 px-4 md:px-10 bg-white">
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
        {banners.map((banner) => (
          <div
            key={banner.id}
            className={`${banner.bgColor} rounded-2xl p-6 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between relative overflow-hidden min-h-[260px]`}
          >
            {/* Text Content */}
            <div className="z-10 w-full md:max-w-[55%] flex flex-col gap-2">
              <span className={`${banner.textColor} text-base md:text-xl font-medium`}>
                {banner.offer}
              </span>

              <h3 className="text-[#555555] text-xl md:text-4xl font-semibold leading-tight">
                {banner.title}
              </h3>

              <p className="text-gray-400 text-sm md:text-base mt-2">
                {banner.description}
              </p>

              <button className="mt-4 md:mt-6 w-fit bg-[#222222] text-white px-6 py-2.5 rounded text-xs md:text-sm font-bold uppercase tracking-wider hover:bg-black transition-colors">
                Shop Now
              </button>
            </div>

            {/* Image */}
            <div className="relative md:absolute right-0 bottom-0 w-full md:w-[60%] flex justify-center md:justify-end mt-6 md:mt-0">
              <img
                src={banner.image}
                alt={banner.title}
                className="max-w-[220px] md:max-w-full object-contain transition-transform duration-500"
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default OfferBanners;
