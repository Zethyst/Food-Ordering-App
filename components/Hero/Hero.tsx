import { MapPin, Search } from "lucide-react";
import React from "react";

function Hero() {
  return (
    <section className="bg-gradient-to-r from-orange-500 to-orange-400 text-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Delicious Food, Delivered Fast
          </h1>
          <p className="text-xl md:text-2xl mb-10 text-orange-50">
            Order from the best restaurants in your area
          </p>

          {/* Search Bar */}
          <div className="max-w-3xl mx-auto">
            <div className="bg-white rounded-full shadow-lg p-2 flex items-center">
              <MapPin className="w-6 h-6 text-gray-400 ml-4" />
              <input
                type="text"
                placeholder="Enter your delivery address"
                className="flex-1 px-4 py-3 text-gray-900 outline-none"
              />
              <button className="bg-orange-500 text-white cursor-pointer px-8 py-3 rounded-full hover:bg-orange-600 transition flex items-center space-x-2">
                <Search className="w-5 h-5" />
                <span>Find Food</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
