import Image from "next/image";
import Link from "next/link";

const featuredProperties = [
  {
    id: 1,
    title: "Luxury Villa in Lagos",
    location: "Lagos, Nigeria",
    type: "House",
    price: "₦150,000,000",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop&q=80",
  },
  {
    id: 2,
    title: "Modern Apartment in Abuja",
    location: "Abuja, Nigeria",
    type: "House",
    price: "₦85,000,000",
    image: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=800&h=600&fit=crop&q=80",
  },
  {
    id: 3,
    title: "Prime Land in Port Harcourt",
    location: "Port Harcourt, Nigeria",
    type: "Land",
    price: "₦45,000,000",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&h=600&fit=crop&q=80",
  },
  {
    id: 4,
    title: "Elegant Duplex in Kano",
    location: "Kano, Nigeria",
    type: "House",
    price: "₦120,000,000",
    image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&h=600&fit=crop&q=80",
  },
];

export default function FeaturedProperties() {
  return (
    <section className="py-16 bg-primary-black">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12">
          <span className="text-white">Featured</span>{" "}
          <span className="text-primary-red">Properties</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProperties.map((property) => (
            <Link
              key={property.id}
              href="/buy"
              className="bg-gray-900 rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow group border border-gray-800"
            >
              <div className="relative h-48 w-full">
                <Image
                  src={property.image}
                  alt={property.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 right-4 bg-primary-red text-white px-3 py-1 rounded-full text-sm font-semibold">
                  {property.type}
                </div>
              </div>
              <div className="p-4">
                <h3 className="text-xl font-bold text-white mb-2">
                  {property.title}
                </h3>
                <p className="text-gray-400 mb-2">{property.location}</p>
                <p className="text-primary-gold text-2xl font-bold">
                  {property.price}
                </p>
              </div>
            </Link>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link
            href="/buy"
            className="inline-block bg-primary-gold hover:bg-yellow-600 text-primary-black px-8 py-3 rounded-lg font-semibold transition-colors"
          >
            View All Properties
          </Link>
        </div>
      </div>
    </section>
  );
}

