import React from "react";
import { ShoppingCart, ShieldCheck, Store, Heart, Gift } from "lucide-react";

const SearchTagsAndFeatures = () => {
  const tags = [
    "Blue diamon almonds",
    "Angie's Boomchickapop Corn",
    "Salty kettle Corn",
    "Chobani Greek Yogurt",
    "Sweet Vanilla Yogurt",
    "Foster Farms Takeout Crispy wings",
    "Warrior Blend Organic",
    "Chao Cheese Creamy",
    "Chicken meatballs",
    "Blue diamon almonds",
    "Angie's Boomchickapop Corn",
    "Salty kettle Corn",
    "Chobani Greek Yogurt",
    "Sweet Vanilla Yogurt",
    "Foster Farms Takeout Crispy wings",
    "Warrior Blend Organic",
    "Chao Cheese Creamy",
    "Chicken meatballs",
  ];

  const features = [
    {
      icon: <ShoppingCart size={24} />,
      title: "Free delivery",
      desc: "Lorem ipsum dolor sit amet, consectetur adipi elit.",
    },
    {
      icon: <ShieldCheck size={24} />,
      title: "100% secure payment",
      desc: "Lorem ipsum dolor sit amet, consectetur adipi elit.",
    },
    {
      icon: <Store size={24} />,
      title: "Quality guarantee",
      desc: "Lorem ipsum dolor sit amet, consectetur adipi elit.",
    },
    {
      icon: <Heart size={24} />,
      title: "Guaranteed savings",
      desc: "Lorem ipsum dolor sit amet, consectetur adipi elit.",
    },
    {
      icon: <Gift size={24} />,
      title: "Daily offers",
      desc: "Lorem ipsum dolor sit amet, consectetur adipi elit.",
    },
  ];

  return (
    <section className="w-full py-10 md:py-16 px-4 md:px-12 bg-white mt-8 md:mt-12">
      <div className="max-w-[1440px] mx-auto">
        
        {/* 🔍 People are also looking for */}
        <div className="mb-14 md:mb-20">
          <h2 className="text-2xl md:text-3xl font-normal text-slate-500 mb-6 md:mb-8">
            People are also looking for
          </h2>

          {/* Mobile scroll / Desktop wrap */}
          <div className="flex gap-3 overflow-x-auto md:flex-wrap md:overflow-visible no-scrollbar">
            {tags.map((tag, index) => (
              <button
                key={index}
                className="bg-[#FFC107] hover:bg-[#e0ab06] text-slate-800 px-4 py-2 rounded-md text-sm font-medium transition-colors whitespace-nowrap shrink-0"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* 🛡 Service Features */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 border-t border-gray-100 pt-10 md:pt-16">
          {features.map((item, index) => (
            <div
              key={index}
              className="flex gap-4 items-start sm:items-start text-center sm:text-left group"
            >
              {/* Icon */}
              <div className="text-slate-800 shrink-0 group-hover:scale-110 transition-transform">
                {item.icon}
              </div>

              {/* Text */}
              <div className="space-y-1">
                <h4 className="text-slate-600 font-medium text-base md:text-lg leading-tight">
                  {item.title}
                </h4>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default SearchTagsAndFeatures;
