
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Hotel, Image, MapPin, DollarSign, FileText, Trash2, Edit } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Header } from "@/components/Header";

interface Hotel {
  id: number;
  name: string;
  location: string;
  price: number;
  description: string;
  image: string;
  amenities: string[];
}

const Admin = () => {
  const [hotels, setHotels] = useState<Hotel[]>([
    {
      id: 1,
      name: "Hotel Paradise Resort",
      location: "Rio de Janeiro, RJ",
      price: 350,
      description: "Luxuoso resort à beira-mar com vista panorâmica",
      image: "https://images.unsplash.com/photo-1721322800607-8c38375eef04?w=500&h=300&fit=crop",
      amenities: ["Piscina", "Spa", "WiFi", "Café da manhã"]
    }
  ]);

  const [formData, setFormData] = useState({
    name: "",
    location: "",
    price: "",
    description: "",
    image: "",
    amenities: [] as string[]
  });

  const [editingId, setEditingId] = useState<number | null>(null);
  const { toast } = useToast();

  const availableAmenities = [
    "WiFi", "Piscina", "Academia", "Spa", "Restaurante", "Bar", 
    "Café da manhã", "Estacionamento", "Pet Friendly", "Business Center",
    "Vista para o mar", "Ar condicionado", "TV a cabo", "Minibar"
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.location || !formData.price || !formData.description) {
      toast({
        title: "Erro",
        description: "Por favor, preencha todos os campos obrigatórios.",
        variant: "destructive",
      });
      return;
    }

    const hotelData = {
      id: editingId || Date.now(),
      name: formData.name,
      location: formData.location,
      price: parseFloat(formData.price),
      description: formData.description,
      image: formData.image || "https://images.unsplash.com/photo-1721322800607-8c38375eef04?w=500&h=300&fit=crop",
      amenities: formData.amenities
    };

    if (editingId) {
      setHotels(hotels.map(hotel => hotel.id === editingId ? hotelData : hotel));
      toast({
        title: "Sucesso!",
        description: "Hotel atualizado com sucesso.",
      });
      setEditingId(null);
    } else {
      setHotels([...hotels, hotelData]);
      toast({
        title: "Sucesso!",
        description: "Novo hotel adicionado com sucesso.",
      });
    }

    // Reset form
    setFormData({
      name: "",
      location: "",
      price: "",
      description: "",
      image: "",
      amenities: []
    });
  };

  const handleEdit = (hotel: Hotel) => {
    setFormData({
      name: hotel.name,
      location: hotel.location,
      price: hotel.price.toString(),
      description: hotel.description,
      image: hotel.image,
      amenities: hotel.amenities
    });
    setEditingId(hotel.id);
  };

  const handleDelete = (id: number) => {
    setHotels(hotels.filter(hotel => hotel.id !== id));
    toast({
      title: "Hotel removido",
      description: "O hotel foi removido com sucesso.",
    });
  };

  const toggleAmenity = (amenity: string) => {
    if (formData.amenities.includes(amenity)) {
      setFormData({
        ...formData,
        amenities: formData.amenities.filter(a => a !== amenity)
      });
    } else {
      setFormData({
        ...formData,
        amenities: [...formData.amenities, amenity]
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-100">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Painel Administrativo
          </h1>
          <p className="text-gray-600">Gerencie os hotéis e suas informações</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Formulário de Cadastro/Edição */}
          <div className="lg:col-span-1">
            <Card className="shadow-xl border-0">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Plus className="h-5 w-5" />
                  <span>{editingId ? "Editar Hotel" : "Novo Hotel"}</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Nome do Hotel *</Label>
                    <div className="relative">
                      <Hotel className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        placeholder="Nome do hotel"
                        className="pl-10"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="location">Localização *</Label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <Input
                        id="location"
                        value={formData.location}
                        onChange={(e) => setFormData({...formData, location: e.target.value})}
                        placeholder="Cidade, Estado"
                        className="pl-10"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="price">Preço por Noite (R$) *</Label>
                    <div className="relative">
                      <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <Input
                        id="price"
                        type="number"
                        min="0"
                        step="0.01"
                        value={formData.price}
                        onChange={(e) => setFormData({...formData, price: e.target.value})}
                        placeholder="0.00"
                        className="pl-10"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="image">URL da Imagem</Label>
                    <div className="relative">
                      <Image className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <Input
                        id="image"
                        type="url"
                        value={formData.image}
                        onChange={(e) => setFormData({...formData, image: e.target.value})}
                        placeholder="https://exemplo.com/imagem.jpg"
                        className="pl-10"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">Descrição *</Label>
                    <Textarea
                      id="description"
                      value={formData.description}
                      onChange={(e) => setFormData({...formData, description: e.target.value})}
                      placeholder="Descreva o hotel..."
                      rows={3}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Comodidades</Label>
                    <div className="grid grid-cols-2 gap-2 max-h-48 overflow-y-auto p-2 border rounded-lg">
                      {availableAmenities.map((amenity) => (
                        <div key={amenity} className="flex items-center space-x-2">
                          <input
                            type="checkbox"
                            id={amenity}
                            checked={formData.amenities.includes(amenity)}
                            onChange={() => toggleAmenity(amenity)}
                            className="rounded border-gray-300"
                          />
                          <label htmlFor={amenity} className="text-sm cursor-pointer">
                            {amenity}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700"
                  >
                    {editingId ? "Atualizar Hotel" : "Adicionar Hotel"}
                  </Button>

                  {editingId && (
                    <Button 
                      type="button" 
                      variant="outline" 
                      className="w-full"
                      onClick={() => {
                        setEditingId(null);
                        setFormData({
                          name: "",
                          location: "",
                          price: "",
                          description: "",
                          image: "",
                          amenities: []
                        });
                      }}
                    >
                      Cancelar Edição
                    </Button>
                  )}
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Lista de Hotéis */}
          <div className="lg:col-span-2">
            <Card className="shadow-xl border-0">
              <CardHeader>
                <CardTitle>Hotéis Cadastrados ({hotels.length})</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {hotels.map((hotel) => (
                    <div key={hotel.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                      <div className="flex items-start justify-between">
                        <div className="flex space-x-4 flex-1">
                          <img
                            src={hotel.image}
                            alt={hotel.name}
                            className="w-24 h-24 object-cover rounded-lg"
                          />
                          <div className="flex-1">
                            <h3 className="font-bold text-lg text-gray-800">{hotel.name}</h3>
                            <p className="text-gray-600 flex items-center">
                              <MapPin className="h-4 w-4 mr-1" />
                              {hotel.location}
                            </p>
                            <p className="text-2xl font-bold text-blue-600 mt-1">
                              R$ {hotel.price}/noite
                            </p>
                            <p className="text-gray-600 text-sm mt-2 line-clamp-2">
                              {hotel.description}
                            </p>
                            <div className="flex flex-wrap gap-1 mt-2">
                              {hotel.amenities.slice(0, 3).map((amenity, index) => (
                                <span key={index} className="bg-blue-100 text-blue-700 px-2 py-1 rounded-full text-xs">
                                  {amenity}
                                </span>
                              ))}
                              {hotel.amenities.length > 3 && (
                                <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-xs">
                                  +{hotel.amenities.length - 3} mais
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                        <div className="flex flex-col space-y-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleEdit(hotel)}
                            className="flex items-center space-x-1"
                          >
                            <Edit className="h-4 w-4" />
                            <span>Editar</span>
                          </Button>
                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => handleDelete(hotel.id)}
                            className="flex items-center space-x-1"
                          >
                            <Trash2 className="h-4 w-4" />
                            <span>Excluir</span>
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                  
                  {hotels.length === 0 && (
                    <div className="text-center py-8 text-gray-500">
                      <Hotel className="h-12 w-12 mx-auto mb-4 opacity-50" />
                      <p className="text-lg">Nenhum hotel cadastrado ainda</p>
                      <p className="text-sm">Adicione o primeiro hotel usando o formulário ao lado</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admin;
