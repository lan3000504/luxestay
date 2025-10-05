import React, { useState, useEffect } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import FilterTabs from "../components/FilterTabs";
import PropertyCard from "../components/PropertyCard";
import Footer from "../components/Footer";

export default function LuxeStays() {
  const [activeTab, setActiveTab] = useState("all");
  const [properties, setProperties] = useState([]);

  // Fetch data from Django API
  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/api/properties/")
      .then((res) => setProperties(res.data))
      .catch((err) => console.error(err));
  }, []);

  // Filter properties by tab
  const filteredProperties =
    activeTab === "all"
      ? properties
      : properties.filter((p) => p.type === activeTab);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-gray-50 to-slate-100">
      <Navbar />
      <Hero />
      <FilterTabs activeTab={activeTab} setActiveTab={setActiveTab} />

      <div className="max-w-7xl mx-auto px-6 py-8">
        {activeTab === "all" && (
          <div className="mb-8">
            <h3 className="text-3xl font-bold text-gray-900 mb-2">
              ✨ Featured Properties
            </h3>
            <p className="text-gray-600">
              Hand-picked luxury spaces for unforgettable experiences
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProperties.map((property) => (
            <PropertyCard key={property.id} {...property} />
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
}
