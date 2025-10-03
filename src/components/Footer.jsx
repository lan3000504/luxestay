import React from "react";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-gray-900 to-gray-800 text-white mt-20 py-12">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <div className="flex items-center justify-center space-x-2 mb-4">
          <div className="bg-gradient-to-br from-indigo-400 to-purple-400 p-2 rounded-xl">
            <div className="w-6 h-6 bg-white rounded-lg" />
          </div>
          <h1 className="text-2xl font-bold">Luxe Stays</h1>
        </div>
        <p className="text-gray-400 mb-6">Your gateway to extraordinary living spaces</p>
        <div className="flex justify-center gap-8 text-sm">
          <a href="#" className="hover:text-indigo-400 transition">About</a>
          <a href="#" className="hover:text-indigo-400 transition">Contact</a>
          <a href="#" className="hover:text-indigo-400 transition">Terms</a>
          <a href="#" className="hover:text-indigo-400 transition">Privacy</a>
        </div>
      </div>
    </footer>
  );
}
