import React from "react";

const Footer = () => {
  return (
    <footer className="w-full bg-white border-t border-gray-100">
      {/* Top Section */}
      <div className="max-w-[1440px] mx-auto px-6  py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">

          {/* Logo */}
          <div className="flex flex-col gap-2">
            <img
              src="/images/logo.png"
              alt="SIAZ"
              className="h-10"
            />

        
          </div>

          {/* Ultras */}
          <div>
            <h4 className="text-lg font-medium text-gray-800 mb-4">Ultras</h4>
            <ul className="space-y-3 text-sm text-gray-500">
              <li>About us</li>
              <li>Conditions</li>
              <li>Our Journals</li>
              <li>Careers</li>
              <li>Affiliate Programme</li>
              <li>Ultras Press</li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="text-lg font-medium text-gray-800 mb-4">
              Customer Service
            </h4>
            <ul className="space-y-3 text-sm text-gray-500">
              <li>FAQ</li>
              <li>Contact</li>
              <li>Privacy Policy</li>
              <li>Returns & Refunds</li>
              <li>Cookie Guidelines</li>
              <li>Delivery Information</li>
            </ul>
          </div>

          {/* Customer Service Duplicate */}
          <div>
            <h4 className="text-lg font-medium text-gray-800 mb-4">
              Customer Service
            </h4>
            <ul className="space-y-3 text-sm text-gray-500">
              <li>FAQ</li>
              <li>Contact</li>
              <li>Privacy Policy</li>
              <li>Returns & Refunds</li>
              <li>Cookie Guidelines</li>
              <li>Delivery Information</li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="lg:pl-6">
            <h4 className="text-lg font-medium text-gray-800 mb-4">
              Subscribe Us
            </h4>
            <p className="text-sm text-gray-500 mb-4">
              Subscribe to our newsletter to get updates about our grand offers.
            </p>

            <div className="flex rounded-md border border-gray-200">
              <input
                type="email"
                placeholder="Email Address"
                className="flex-1 px-1 py-2 text-sm outline-none"
              />
              <button className="bg-black text-white px-1 text-sm font-medium">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-100">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <span>© 2023 Siazhub. All rights reserved.</span>
          <span>
            Designed By{" "}
            <a
              href="#"
              className="text-gray-700 underline hover:text-black"
            >
              Hypernxt
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
