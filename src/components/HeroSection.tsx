
import { Button } from "@/components/ui/button";
import { Calendar, MapPin, Users } from "lucide-react";

export const HeroSection = () => {
  return (
    <section className="relative bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 py-20 overflow-hidden">
      <div className="absolute inset-0 bg-black/20"></div>
      <div className="relative container mx-auto px-4 text-center">
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
          Encontre o Hotel Perfeito
          <span className="block text-2xl md:text-3xl font-normal mt-2 text-blue-100">
            para sua próxima viagem
          </span>
        </h1>
        
        <p className="text-xl text-blue-100 mb-12 max-w-2xl mx-auto">
          Descubra experiências únicas em hotéis selecionados com o melhor custo-benefício
        </p>

        <div className="bg-white rounded-2xl shadow-2xl p-6 max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="flex items-center space-x-2">
              <MapPin className="h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Destino"
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            
            <div className="flex items-center space-x-2">
              <Calendar className="h-5 w-5 text-gray-400" />
              <input
                type="date"
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            
            <div className="flex items-center space-x-2">
              <Calendar className="h-5 w-5 text-gray-400" />
              <input
                type="date"
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            
            <Button className="w-full h-12 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700">
              Buscar Hotéis
            </Button>
          </div>
        </div>

        <div className="flex justify-center space-x-8 mt-12 text-white">
          <div className="text-center">
            <div className="text-3xl font-bold">1000+</div>
            <div className="text-blue-100">Hotéis</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold">50k+</div>
            <div className="text-blue-100">Reservas</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold">4.9</div>
            <div className="text-blue-100">Avaliação</div>
          </div>
        </div>
      </div>
    </section>
  );
};
