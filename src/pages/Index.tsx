
import { useState } from "react";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { HotelCard } from "@/components/HotelCard";
import { SearchFilters } from "@/components/SearchFilters";

const MOCK_HOTELS = [
  {
    id: 1,
    name: "Hotel Paradise Resort",
    location: "Rio de Janeiro, RJ",
    price: 350,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1721322800607-8c38375eef04?w=500&h=300&fit=crop",
    description: "Luxuoso resort à beira-mar com vista panorâmica",
    amenities: ["Piscina", "Spa", "WiFi", "Café da manhã"]
  },
  {
    id: 2,
    name: "Grand City Hotel",
    location: "São Paulo, SP",
    price: 280,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=500&h=300&fit=crop",
    description: "Hotel moderno no centro da cidade",
    amenities: ["Academia", "Business Center", "WiFi", "Restaurante"]
  },
  {
    id: 3,
    name: "Mountain View Lodge",
    location: "Gramado, RS",
    price: 420,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1492321936769-b49830bc1d1e?w=500&h=300&fit=crop",
    description: "Refúgio aconchegante nas montanhas",
    amenities: ["Lareira", "Vista Montanha", "WiFi", "Pet Friendly"]
  }
];

const Index = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [selectedLocation, setSelectedLocation] = useState("");

  const filteredHotels = MOCK_HOTELS.filter(hotel => {
    const matchesSearch = hotel.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         hotel.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPrice = hotel.price >= priceRange[0] && hotel.price <= priceRange[1];
    const matchesLocation = !selectedLocation || hotel.location.includes(selectedLocation);
    
    return matchesSearch && matchesPrice && matchesLocation;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Header />
      <HeroSection />
      
      <div className="container mx-auto px-4 py-12">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
            Encontre seu Hotel Ideal
          </h2>
          <SearchFilters
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            priceRange={priceRange}
            setPriceRange={setPriceRange}
            selectedLocation={selectedLocation}
            setSelectedLocation={setSelectedLocation}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredHotels.map((hotel) => (
            <HotelCard key={hotel.id} hotel={hotel} />
          ))}
        </div>

        {filteredHotels.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">
              Nenhum hotel encontrado com os filtros selecionados.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Index;
