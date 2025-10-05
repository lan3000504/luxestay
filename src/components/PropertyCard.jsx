import React, { useState } from 'react';
import { MapPin, Star, Heart } from 'lucide-react';

const PropertyCard = ({ image, title, location, price, rating, type, amenities, isFeatured }) => {
  const [isLiked, setIsLiked] = useState(false);

  return (
    <div className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
      {isFeatured && (
        <div className="absolute top-4 left-4 z-10 bg-gradient-to-r from-amber-400 to-amber-600 text-white px-4 py-1 rounded-full text-sm font-semibold shadow-lg">
          ✨ Featured
        </div>
      )}
      
      <button
        onClick={() => setIsLiked(!isLiked)}
        className="absolute top-4 right-4 z-10 bg-white/90 backdrop-blur-sm p-2 rounded-full hover:scale-110 transition-transform"
      >
        <Heart className={`w-5 h-5 ${isLiked ? 'fill-red-500 text-red-500' : 'text-gray-700'}`} />
      </button>

      {/* Image */}
      <div className="relative h-64 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent z-10" />
        <img
          src={image}   // 👈 now loads URL from Django API
          alt={title}
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute bottom-4 left-4 z-20">
          <span className="bg-white/95 backdrop-blur-sm text-gray-800 px-3 py-1 rounded-full text-sm font-medium">
            {type}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-1">{title}</h3>
            <div className="flex items-center text-gray-600 text-sm">
              <MapPin className="w-4 h-4 mr-1" />
              {location}
            </div>
          </div>
          <div className="flex items-center bg-amber-50 px-2 py-1 rounded-lg">
            <Star className="w-4 h-4 fill-amber-400 text-amber-400 mr-1" />
            <span className="text-sm font-semibold text-gray-900">{rating}</span>
          </div>
        </div>

        <div className="flex items-center gap-3 mb-4">
          {amenities.map((amenity, idx) => (
            <div key={idx} className="text-gray-600 text-sm">
              {amenity}
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <div>
            <span className="text-2xl font-bold text-gray-900">${price}</span>
            <span className="text-gray-600 text-sm ml-1">/ {type === 'short-stay' ? 'night' : 'month'}</span>
          </div>
          <button className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-2 rounded-full font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl">
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;
