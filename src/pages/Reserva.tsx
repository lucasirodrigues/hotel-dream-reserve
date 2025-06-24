
import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CalendarIcon, MapPin, Star, Users, CreditCard, Check } from "lucide-react";
import { format, differenceInDays } from "date-fns";
import { ptBR } from "date-fns/locale";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { Header } from "@/components/Header";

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
  }
];

const Reserva = () => {
  const { hotelId } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const hotel = MOCK_HOTELS.find(h => h.id === parseInt(hotelId || "1"));
  
  const [checkIn, setCheckIn] = useState<Date>();
  const [checkOut, setCheckOut] = useState<Date>();
  const [guests, setGuests] = useState("2");
  const [roomType, setRoomType] = useState("");
  const [guestName, setGuestName] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [guestPhone, setGuestPhone] = useState("");

  if (!hotel) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Hotel não encontrado</h1>
          <Button onClick={() => navigate("/")}>Voltar ao início</Button>
        </div>
      </div>
    );
  }

  const numberOfNights = checkIn && checkOut ? differenceInDays(checkOut, checkIn) : 0;
  const totalPrice = numberOfNights * hotel.price;

  const handleReservation = () => {
    if (!checkIn || !checkOut || !guestName || !guestEmail || !roomType) {
      toast({
        title: "Campos obrigatórios",
        description: "Por favor, preencha todos os campos obrigatórios.",
        variant: "destructive",
      });
      return;
    }

    if (numberOfNights <= 0) {
      toast({
        title: "Datas inválidas",
        description: "A data de check-out deve ser posterior à data de check-in.",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Reserva confirmada!",
      description: `Sua reserva no ${hotel.name} foi confirmada com sucesso.`,
    });

    // Simular redirecionamento para página de confirmação
    setTimeout(() => {
      navigate("/");
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <Button 
              variant="ghost" 
              onClick={() => navigate("/")}
              className="mb-4"
            >
              ← Voltar aos hotéis
            </Button>
            
            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              Reservar Quarto
            </h1>
            <p className="text-gray-600">Complete os dados para finalizar sua reserva</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Informações do Hotel */}
            <div className="lg:col-span-2 space-y-6">
              <Card className="shadow-xl border-0">
                <CardContent className="p-6">
                  <div className="flex space-x-6">
                    <img
                      src={hotel.image}
                      alt={hotel.name}
                      className="w-32 h-32 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <h2 className="text-2xl font-bold text-gray-800 mb-2">{hotel.name}</h2>
                      
                      <div className="flex items-center text-gray-600 mb-2">
                        <MapPin className="h-4 w-4 mr-1" />
                        <span>{hotel.location}</span>
                      </div>
                      
                      <div className="flex items-center mb-3">
                        <Star className="h-4 w-4 text-yellow-400 fill-current mr-1" />
                        <span className="font-semibold">{hotel.rating}</span>
                        <span className="text-gray-600 ml-1">• Excelente</span>
                      </div>
                      
                      <p className="text-gray-600 text-sm mb-4">{hotel.description}</p>
                      
                      <div className="flex flex-wrap gap-2">
                        {hotel.amenities.map((amenity, index) => (
                          <span key={index} className="bg-blue-100 text-blue-700 px-2 py-1 rounded-full text-xs">
                            {amenity}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Formulário de Reserva */}
              <Card className="shadow-xl border-0">
                <CardHeader>
                  <CardTitle>Dados da Reserva</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Datas */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Check-in *</Label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant="outline"
                            className={cn(
                              "w-full justify-start text-left font-normal",
                              !checkIn && "text-muted-foreground"
                            )}
                          >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {checkIn ? format(checkIn, "PPP", { locale: ptBR }) : "Selecione a data"}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                          <Calendar
                            mode="single"
                            selected={checkIn}
                            onSelect={setCheckIn}
                            disabled={(date) => date < new Date()}
                            initialFocus
                            className="pointer-events-auto"
                          />
                        </PopoverContent>
                      </Popover>
                    </div>

                    <div className="space-y-2">
                      <Label>Check-out *</Label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant="outline"
                            className={cn(
                              "w-full justify-start text-left font-normal",
                              !checkOut && "text-muted-foreground"
                            )}
                          >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {checkOut ? format(checkOut, "PPP", { locale: ptBR }) : "Selecione a data"}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                          <Calendar
                            mode="single"
                            selected={checkOut}
                            onSelect={setCheckOut}
                            disabled={(date) => date <= (checkIn || new Date())}
                            initialFocus
                            className="pointer-events-auto"
                          />
                        </PopoverContent>
                      </Popover>
                    </div>
                  </div>

                  {/* Número de Hóspedes e Tipo de Quarto */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="guests">Número de Hóspedes</Label>
                      <Select value={guests} onValueChange={setGuests}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1">1 Hóspede</SelectItem>
                          <SelectItem value="2">2 Hóspedes</SelectItem>
                          <SelectItem value="3">3 Hóspedes</SelectItem>
                          <SelectItem value="4">4 Hóspedes</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label>Tipo de Quarto *</Label>
                      <Select value={roomType} onValueChange={setRoomType}>
                        <SelectTrigger>
                          <SelectValue placeholder="Selecione o tipo" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="standard">Quarto Standard</SelectItem>
                          <SelectItem value="deluxe">Quarto Deluxe</SelectItem>
                          <SelectItem value="suite">Suíte</SelectItem>
                          <SelectItem value="presidential">Suíte Presidencial</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Dados do Hóspede */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-800">Dados do Hóspede Principal</h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="guestName">Nome Completo *</Label>
                        <Input
                          id="guestName"
                          value={guestName}
                          onChange={(e) => setGuestName(e.target.value)}
                          placeholder="Seu nome completo"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="guestEmail">Email *</Label>
                        <Input
                          id="guestEmail"
                          type="email"
                          value={guestEmail}
                          onChange={(e) => setGuestEmail(e.target.value)}
                          placeholder="seu@email.com"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="guestPhone">Telefone</Label>
                      <Input
                        id="guestPhone"
                        value={guestPhone}
                        onChange={(e) => setGuestPhone(e.target.value)}
                        placeholder="(11) 99999-9999"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Resumo da Reserva */}
            <div className="lg:col-span-1">
              <Card className="shadow-xl border-0 sticky top-8">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <CreditCard className="h-5 w-5" />
                    <span>Resumo da Reserva</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Período:</span>
                      <span className="font-medium">
                        {checkIn && checkOut 
                          ? `${numberOfNights} ${numberOfNights === 1 ? 'noite' : 'noites'}`
                          : '-'
                        }
                      </span>
                    </div>

                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Check-in:</span>
                      <span className="font-medium">
                        {checkIn ? format(checkIn, "dd/MM/yyyy") : '-'}
                      </span>
                    </div>

                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Check-out:</span>
                      <span className="font-medium">
                        {checkOut ? format(checkOut, "dd/MM/yyyy") : '-'}
                      </span>
                    </div>

                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Hóspedes:</span>
                      <span className="font-medium">{guests} pessoa{guests !== "1" ? 's' : ''}</span>
                    </div>

                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Tipo de quarto:</span>
                      <span className="font-medium">
                        {roomType ? roomType.charAt(0).toUpperCase() + roomType.slice(1) : '-'}
                      </span>
                    </div>
                  </div>

                  <div className="border-t pt-4">
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-gray-600">Diária:</span>
                      <span>R$ {hotel.price}/noite</span>
                    </div>
                    
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-gray-600">Subtotal:</span>
                      <span>R$ {totalPrice}</span>
                    </div>
                    
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-gray-600">Taxas:</span>
                      <span>R$ 0</span>
                    </div>

                    <div className="border-t pt-2">
                      <div className="flex justify-between text-lg font-bold">
                        <span>Total:</span>
                        <span className="text-blue-600">R$ {totalPrice}</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4">
                    <Button 
                      onClick={handleReservation}
                      className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-semibold py-3"
                      disabled={!checkIn || !checkOut || numberOfNights <= 0}
                    >
                      <Check className="h-4 w-4 mr-2" />
                      Confirmar Reserva
                    </Button>
                  </div>

                  <div className="text-xs text-gray-500 text-center">
                    Ao confirmar, você concorda com os termos de uso e política de cancelamento.
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reserva;
