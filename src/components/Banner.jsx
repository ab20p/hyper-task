import React from "react";

const AppPromotionSection = () => {
  return (
    <section className="w-full py-8 sm:py-10 px-4 sm:px-6 md:px-12 bg-white md:mt-24">
      {/* Background Container */}
      <div
        className="
  max-w-[1440px] mx-auto
  bg-[#FEF5E7]
  rounded-[2rem] sm:rounded-[2.5rem]
  px-4 py-10 sm:p-10
  relative
  overflow-hidden md:overflow-visible
  flex flex-col lg:flex-row items-center
  gap-10 lg:gap-24
"
      >
        {/* 📱 Phone Mockup */}
        <div
          className="
  w-full lg:w-1/3
  flex justify-center lg:justify-end
  md:-mt-24 md:-mb-24
"
        >
          <div className="relative w-full max-w-[240px] sm:max-w-[280px] md:max-w-[340px]">
            <img
              src="/images/mob.png"
              alt="Foodmart App Mockup"
              className="w-full h-auto drop-shadow-2xl"
            />
          </div>
        </div>

        {/* 📝 Content */}
        <div className="w-full lg:w-2/3 space-y-6 sm:space-y-8 text-center lg:text-left">
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-normal text-slate-700 leading-tight">
            Shop faster with foodmart App
          </h2>

          <p className="text-slate-500 text-sm sm:text-base md:text-lg leading-relaxed max-w-xl sm:max-w-2xl mx-auto lg:mx-0">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sagittis
            sed ptibus liberolectus nonet psyroin. Amet sed lorem posuere sit
            iaculis amet, ac urna. Adipiscing fames semper erat ac in
            suspendisse iaculis. Amet blandit tortor praesent ante vitae.
          </p>

          {/* 📲 App Store Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2 sm:pt-4">
            <a href="#" className="transition-transform active:scale-95">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg"
                alt="Download on App Store"
                className="h-12 sm:h-14 md:h-16 w-auto"
              />
            </a>
            <a href="#" className="transition-transform active:scale-95">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                alt="Get it on Google Play"
                className="h-12 sm:h-14 md:h-16 w-auto"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppPromotionSection;
