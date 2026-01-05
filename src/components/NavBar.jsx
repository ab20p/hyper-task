import React, { useState } from 'react';
import { Search, User, Heart, ChevronDown, ShoppingCart } from 'lucide-react';
import logo from "/images/logo.png";

const Header = () => {
  const [showSearch, setShowSearch] = useState(false);

  return (
    <>
      {/* Main Header */}
      <header className="w-full bg-white px-4 md:px-12 py-4 flex items-center justify-between border-b border-gray-300">

        {/* Logo */}
        <div className="flex-shrink-0">
          <img src={logo} alt="SIAZ Logo" className="h-10 md:h-12 w-auto" />
        </div>

        {/* Desktop Search */}
        <div className="hidden lg:flex flex-grow max-w-2xl items-center bg-[#F7F7F7] rounded-xl px-3 py-3">
          <div className="flex items-center gap-2 border-r border-gray-300 pr-4 mr-4 whitespace-nowrap">
            <span className="text-gray-600 text-sm">All Categories</span>
            <ChevronDown size={16} className="text-gray-500" />
          </div>
          <input
            type="text"
            placeholder="Search for more than 20,000 products"
            className="bg-transparent w-full outline-none text-sm text-gray-500"
          />
          <Search size={20} className="text-gray-400 ml-2" />
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-4 md:gap-6">

          {/* Partner (Desktop only) */}
          <a href="#" className="hidden md:block text-[#666] text-sm hover:text-black">
            Apply for Store <br /> Partner
          </a>

          {/* Icons */}
          <div className="flex items-center gap-3">
            <button
              className="lg:hidden p-2 bg-[#F7F7F7] rounded-full"
              onClick={() => setShowSearch(!showSearch)}
            >
              <Search size={20} />
            </button>

            <div className="p-2 bg-[#F7F7F7] rounded-full">
              <User size={20} />
            </div>

            <div className="p-2 bg-[#F7F7F7] rounded-full">
              <Heart size={20} />
            </div>

            {/* Cart */}
            <div className="flex items-center gap-2 bg-[#F7F7F7] px-3 py-2 rounded-full">
              <ShoppingCart size={18} />
              <span className="hidden sm:block font-semibold">$1290</span>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Search Bar */}
      {showSearch && (
        <div className="lg:hidden px-4 py-3 bg-white border-b">
          <div className="flex items-center bg-[#F7F7F7] rounded-xl px-3 py-3">
            <input
              type="text"
              placeholder="Search products..."
              className="bg-transparent w-full outline-none text-sm"
            />
            <Search size={20} className="text-gray-400 ml-2" />
          </div>
        </div>
      )}
    </>
  );
};

export default Header;
