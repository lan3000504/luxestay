import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import FilterTabs from "../components/FilterTabs";
import PropertyCard from "../components/PropertyCard";
import Footer from "../components/Footer";


import { Wifi, Coffee, Dumbbell, Car, Users } from "lucide-react";

export default function LuxeStays() {
  const [activeTab, setActiveTab] = useState("all");
  const [menuOpen, setMenuOpen] = useState(false);

  // Mock data
  const properties = [
    {
      id: 1,
      image: "bg-gradient-to-br from-blue-400 via-purple-300 to-pink-300",
      title: "Skyline Penthouse",
      location: "Manhattan, New York",
      price: 450,
      rating: 4.9,
      type: "Short Stay",
      amenities: [<Wifi className="w-4 h-4" />, <Coffee className="w-4 h-4" />, <Dumbbell className="w-4 h-4" />],
      isFeatured: true
    },
    {
      id: 2,
      image: "bg-gradient-to-br from-amber-300 via-orange-200 to-yellow-300",
      title: "Golden Heights Loft",
      location: "Downtown LA",
      price: 2800,
      rating: 4.8,
      type: "Long Stay",
      amenities: [<Wifi className="w-4 h-4" />, <Car className="w-4 h-4" />, <Dumbbell className="w-4 h-4" />],
      isFeatured: true
    }
  ];

  const filteredProperties =
    activeTab === "all"
      ? properties
      : properties.filter(p => p.type.toLowerCase().replace(" ", "-") === activeTab);

  const handleBooking = (id) => {
    alert(`Booking property with ID: ${id}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-gray-50 to-slate-100">
        
        <Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
        <Hero />
        <div className="max-w-7xl mx-auto px-6 py-8">
        <FilterTabs activeTab={activeTab} setActiveTab={setActiveTab} />

        {activeTab === "all" && (
          <div className="mb-8">
            <h3 className="text-3xl font-bold text-gray-900 mb-2">✨ Featured Properties</h3>
            <p className="text-gray-600">Hand-picked luxury spaces for unforgettable experiences</p>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProperties.map((property) => (
            <PropertyCard key={property.id} {...property} onBook={() => handleBooking(property.id)} />
          ))}
        </div>
      </div>
       <Footer />

        
     
    </div>
  );
}
