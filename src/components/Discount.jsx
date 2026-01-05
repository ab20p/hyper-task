import React from 'react';

const DiscountSubscription = () => {
  return (
    <section className="w-full py-12 px-6 md:px-12 bg-white">
      {/* Main Container with rounded corners and soft blue background */}
      <div className="max-w-[100%] mx-auto bg-[#E6F3F9] rounded-[2.5rem] p-10 md:p-20 relative overflow-hidden group">
        
        {/* Decorative background leaf pattern (Optional detail based on image) */}
        <div className="absolute bottom-0 left-0 opacity-10 pointer-events-none">
           <svg width="200" height="200" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M10 190C10 90 90 10 190 10" stroke="currentColor" strokeWidth="2" />
           </svg>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
          
          {/* Left Column: Content */}
          <div className="space-y-6">
            <h2 className="text-[#555555] text-5xl md:text-5xl font-normal leading-tight">
              Get <span className="text-[#D4A017] font-medium">25% Discount</span> <br /> 
              on your first purchase
            </h2>
            <p className="text-slate-500 text-lg max-w-lg leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
              Dictumst amet, metus, sit massa posuere maecenas. At 
              tellus ut nunc amet vel egestas.
            </p>
          </div>

          {/* Right Column: Form */}
          <div className="bg-transparent max-w-md lg:ml-auto w-full">
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              
              {/* Name Input */}
              <div className="space-y-2">
                <label className="text-slate-500 text-sm ml-1">Name</label>
                <input 
                  type="text" 
                  placeholder="Name" 
                  className="w-full px-6 py-4 rounded-xl border-none bg-white shadow-sm focus:ring-2 focus:ring-[#D4A017] transition-all outline-none text-slate-700"
                />
              </div>

              {/* Email Input */}
              <div className="space-y-2">
                <label className="text-slate-500 text-sm ml-1">Email</label>
                <input 
                  type="email" 
                  placeholder="abc@mail.com" 
                  className="w-full px-6 py-4 rounded-xl border-none bg-white shadow-sm focus:ring-2 focus:ring-[#D4A017] transition-all outline-none text-slate-700"
                />
              </div>

              {/* Newsletter Checkbox */}
              <div className="flex items-center gap-3 py-2">
                <input 
                  type="checkbox" 
                  id="newsletter" 
                  className="w-5 h-5 rounded border-gray-300 text-[#222222] focus:ring-[#222222] cursor-pointer"
                />
                <label htmlFor="newsletter" className="text-slate-500 text-sm cursor-pointer select-none">
                  Subscribe to the newsletter
                </label>
              </div>

              {/* Submit Button */}
              <button 
                type="submit"
                className="w-full bg-[#222222] text-white py-5 rounded-xl font-bold text-lg hover:bg-black transition-colors shadow-lg active:scale-[0.98]"
              >
                Submit
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default DiscountSubscription;