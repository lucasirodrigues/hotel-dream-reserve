
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, Users, CreditCard, Clock, CheckCircle, XCircle } from "lucide-react";
import { Header } from "@/components/Header";

interface Reservation {
  id: number;
  hotelName: string;
  hotelLocation: string;
  hotelImage: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  roomType: string;
  totalPrice: number;
  status: "confirmed" | "pending" | "cancelled";
  bookingDate: string;
}

const MOCK_RESERVATIONS: Reservation[] = [
  {
    id: 1,
    hotelName: "Hotel Paradise Resort",
    hotelLocation: "Rio de Janeiro, RJ",
    hotelImage: "https://images.unsplash.com/photo-1721322800607-8c38375eef04?w=500&h=300&fit=crop",
    checkIn: "2024-07-15",
    checkOut: "2024-07-20",
    guests: 2,
    roomType: "Suíte",
    totalPrice: 1750,
    status: "confirmed",
    bookingDate: "2024-06-20"
  },
  {
    id: 2,
    hotelName: "Grand City Hotel",
    hotelLocation: "São Paulo, SP",
    hotelImage: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=500&h=300&fit=crop",
    checkIn: "2024-08-10",
    checkOut: "2024-08-12",
    guests: 1,
    roomType: "Quarto Standard",
    totalPrice: 560,
    status: "pending",
    bookingDate: "2024-06-22"
  },
  {
    id: 3,
    hotelName: "Mountain View Lodge",
    hotelLocation: "Gramado, RS",
    hotelImage: "https://images.unsplash.com/photo-1492321936769-b49830bc1d1e?w=500&h=300&fit=crop",
    checkIn: "2024-06-01",
    checkOut: "2024-06-05",
    guests: 2,
    roomType: "Quarto Deluxe",
    totalPrice: 1680,
    status: "cancelled",
    bookingDate: "2024-05-15"
  }
];

const Reservas = () => {
  const [reservations] = useState<Reservation[]>(MOCK_RESERVATIONS);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "bg-green-100 text-green-800 border-green-200";
      case "pending":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "cancelled":
        return "bg-red-100 text-red-800 border-red-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "confirmed":
        return <CheckCircle className="h-4 w-4" />;
      case "pending":
        return <Clock className="h-4 w-4" />;
      case "cancelled":
        return <XCircle className="h-4 w-4" />;
      default:
        return null;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "confirmed":
        return "Confirmada";
      case "pending":
        return "Pendente";
      case "cancelled":
        return "Cancelada";
      default:
        return status;
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-BR');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              Minhas Reservas
            </h1>
            <p className="text-gray-600">Gerencie suas reservas de hotel</p>
          </div>

          <div className="space-y-6">
            {reservations.length === 0 ? (
              <Card className="shadow-xl border-0">
                <CardContent className="p-12 text-center">
                  <CreditCard className="h-16 w-16 mx-auto mb-4 text-gray-400" />
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">
                    Nenhuma reserva encontrada
                  </h3>
                  <p className="text-gray-600 mb-6">
                    Você ainda não fez nenhuma reserva. Que tal explorar nossos hotéis?
                  </p>
                  <Button 
                    onClick={() => window.location.href = "/"}
                    className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
                  >
                    Explorar Hotéis
                  </Button>
                </CardContent>
              </Card>
            ) : (
              reservations.map((reservation) => (
                <Card key={reservation.id} className="shadow-xl border-0 hover:shadow-2xl transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-2">
                        <h3 className="text-lg font-semibold text-gray-800">
                          Reserva #{reservation.id}
                        </h3>
                        <Badge className={`${getStatusColor(reservation.status)} flex items-center space-x-1`}>
                          {getStatusIcon(reservation.status)}
                          <span>{getStatusText(reservation.status)}</span>
                        </Badge>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-blue-600">
                          R$ {reservation.totalPrice}
                        </div>
                        <div className="text-sm text-gray-500">
                          Reservado em {formatDate(reservation.bookingDate)}
                        </div>
                      </div>
                    </div>

                    <div className="flex space-x-6">
                      <img
                        src={reservation.hotelImage}
                        alt={reservation.hotelName}
                        className="w-32 h-24 object-cover rounded-lg"
                      />
                      
                      <div className="flex-1">
                        <h4 className="text-xl font-bold text-gray-800 mb-1">
                          {reservation.hotelName}
                        </h4>
                        
                        <div className="flex items-center text-gray-600 mb-3">
                          <MapPin className="h-4 w-4 mr-1" />
                          <span className="text-sm">{reservation.hotelLocation}</span>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                          <div className="flex items-center space-x-2">
                            <Calendar className="h-4 w-4 text-blue-600" />
                            <div>
                              <div className="font-medium">Check-in</div>
                              <div className="text-gray-600">{formatDate(reservation.checkIn)}</div>
                            </div>
                          </div>

                          <div className="flex items-center space-x-2">
                            <Calendar className="h-4 w-4 text-red-600" />
                            <div>
                              <div className="font-medium">Check-out</div>
                              <div className="text-gray-600">{formatDate(reservation.checkOut)}</div>
                            </div>
                          </div>

                          <div className="flex items-center space-x-2">
                            <Users className="h-4 w-4 text-green-600" />
                            <div>
                              <div className="font-medium">Hóspedes</div>
                              <div className="text-gray-600">{reservation.guests} pessoa{reservation.guests > 1 ? 's' : ''}</div>
                            </div>
                          </div>

                          <div>
                            <div className="font-medium">Quarto</div>
                            <div className="text-gray-600">{reservation.roomType}</div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-end space-x-2 mt-6 pt-4 border-t">
                      {reservation.status === "confirmed" && (
                        <>
                          <Button variant="outline" size="sm">
                            Ver Detalhes
                          </Button>
                          <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700">
                            Cancelar
                          </Button>
                        </>
                      )}
                      
                      {reservation.status === "pending" && (
                        <>
                          <Button variant="outline" size="sm">
                            Ver Detalhes
                          </Button>
                          <Button size="sm" className="bg-green-600 hover:bg-green-700">
                            Confirmar Pagamento
                          </Button>
                        </>
                      )}
                      
                      {reservation.status === "cancelled" && (
                        <Button variant="outline" size="sm">
                          Ver Detalhes
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reservas;
