
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Hotel, User, Settings } from "lucide-react";
import { useNavigate } from "react-router-dom";

export const Header = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState<"user" | "admin">("user");
  const navigate = useNavigate();

  const handleLogin = () => {
    navigate("/login");
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserRole("user");
  };

  return (
    <header className="bg-white shadow-lg border-b border-blue-100">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div 
            className="flex items-center space-x-2 cursor-pointer"
            onClick={() => navigate("/")}
          >
            <Hotel className="h-8 w-8 text-blue-600" />
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              HotelReserva
            </h1>
          </div>

          <nav className="hidden md:flex items-center space-x-6">
            <Button variant="ghost" onClick={() => navigate("/")}>
              Hotéis
            </Button>
            <Button variant="ghost" onClick={() => navigate("/reservas")}>
              Minhas Reservas
            </Button>
            {isLoggedIn && userRole === "admin" && (
              <Button 
                variant="ghost" 
                onClick={() => navigate("/admin")}
                className="text-amber-600 hover:text-amber-700"
              >
                <Settings className="h-4 w-4 mr-1" />
                Admin
              </Button>
            )}
          </nav>

          <div className="flex items-center space-x-2">
            {isLoggedIn ? (
              <div className="flex items-center space-x-2">
                <Button variant="ghost" size="sm">
                  <User className="h-4 w-4 mr-1" />
                  Perfil
                </Button>
                <Button variant="outline" size="sm" onClick={handleLogout}>
                  Sair
                </Button>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <Button variant="ghost" size="sm" onClick={handleLogin}>
                  Entrar
                </Button>
                <Button size="sm" onClick={() => navigate("/cadastro")}>
                  Cadastrar
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
