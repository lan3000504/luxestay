import PropertyCard from "./PropertyCard";

const FeaturedSection = ({ properties, onBook }) => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h2 className="text-3xl font-bold text-gray-900 mb-8">Featured Stays</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {properties.filter(p => p.isFeatured).map((property) => (
          <PropertyCard key={property.id} {...property} onBook={onBook} />
        ))}
      </div>
    </div>
  );
};

export default FeaturedSection;
