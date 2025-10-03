import React from "react";
import { Calendar, MapPin, Search } from "lucide-react";

export default function Hero() {
  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white">
      <div className="absolute inset-0 bg-black/20" />
      <div className="relative max-w-7xl mx-auto px-6 py-24 md:py-32">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            Discover Your Perfect
            <span className="block bg-gradient-to-r from-amber-300 to-yellow-200 bg-clip-text text-transparent">
              Urban Escape
            </span>
          </h2>
          <p className="text-xl md:text-2xl mb-8 text-white/90">
            Luxury apartments for short getaways or extended stays
          </p>

          {/* Search Bar */}
          <div className="bg-white rounded-2xl shadow-2xl p-2 flex flex-col md:flex-row gap-2">
            <div className="flex-1 flex items-center px-4 py-3 bg-gray-50 rounded-xl">
              <MapPin className="w-5 h-5 text-gray-400 mr-2" />
              <input 
                type="text" 
                placeholder="Where to?" 
                className="bg-transparent flex-1 outline-none text-gray-800"
              />
            </div>
            <div className="flex-1 flex items-center px-4 py-3 bg-gray-50 rounded-xl">
              <Calendar className="w-5 h-5 text-gray-400 mr-2" />
              <input 
                type="text" 
                placeholder="Check in - Check out" 
                className="bg-transparent flex-1 outline-none text-gray-800"
              />
            </div>
            <button className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-3 rounded-xl font-semibold hover:shadow-xl transition-all flex items-center justify-center">
              <Search className="w-5 h-5 mr-2" />
              Search
            </button>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-white/10 rounded-full blur-xl" />
      <div className="absolute bottom-20 right-10 w-32 h-32 bg-yellow-300/20 rounded-full blur-2xl" />
    </div>
  );
}
