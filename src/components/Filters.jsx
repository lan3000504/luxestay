const Filters = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-8 flex gap-4 overflow-x-auto scrollbar-hide">
      {["All Stays", "Short Stay", "Long Stay", "Luxury", "Budget", "Family"].map((filter) => (
        <button
          key={filter}
          className="px-6 py-2 rounded-full border border-gray-200 text-gray-700 hover:border-indigo-500 hover:text-indigo-600 font-medium whitespace-nowrap"
        >
          {filter}
        </button>
      ))}
    </div>
  );
};

export default Filters;
