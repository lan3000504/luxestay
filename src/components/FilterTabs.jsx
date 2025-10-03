import React from "react";

export default function FilterTabs({ activeTab, setActiveTab }) {
  return (
    <div className="flex items-center justify-center gap-4 mb-12">
      {["all", "short-stay", "long-stay"].map(tab => (
        <button
          key={tab}
          onClick={() => setActiveTab(tab)}
          className={`px-8 py-3 rounded-full font-semibold transition-all ${
            activeTab === tab
              ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg"
              : "bg-white text-gray-700 hover:bg-gray-50"
          }`}
        >
          {tab === "all" ? "All Spaces" : tab === "short-stay" ? "Short Stay" : "Long Stay"}
        </button>
      ))}
    </div>
  );
}
