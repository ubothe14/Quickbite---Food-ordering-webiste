import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  ShoppingCart,
  Menu,
  User,
  Settings,
  Moon,
  Sun,
  BarChart3,
  ClipboardList,
  LayoutDashboard,
} from "lucide-react";
import { useCart } from "@/hooks/useCart";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { useTheme } from "@/hooks/useTheme";

export const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { items } = useCart();
  const { theme, toggleTheme } = useTheme();
  const cartCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const [user, setUser] = useState<{
    name?: string;
    email?: string;
    userType?: string;
  } | null>(null);

  useEffect(() => {
    const activeUser = localStorage.getItem("activeUser");
    if (activeUser) {
      setUser(JSON.parse(activeUser));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("activeUser");
    setUser(null);
    toast.success("You have logged out successfully!");
    navigate("/");
  };

  return (
    <nav
      className="
        sticky top-0 z-50 border-b border-border
        bg-card/80 backdrop-blur-md
        transition-colors duration-500
        dark:bg-card/80
      "
    >
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* 🔶 Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="h-10 w-10 rounded-lg gradient-hero flex items-center justify-center text-white font-bold text-xl shadow-glow">
              QB
            </div>
            <span className="text-xl font-bold bg-gradient-hero bg-clip-text text-transparent dark:text-white">
              QuickBite
            </span>
          </Link>

          {/* 🧭 Nav Links */}
          <div className="hidden md:flex items-center space-x-6">
            {user?.userType === "staff" ? (
              <>
                <Link
                  to="/canteen-dashboard"
                  className={`text-sm font-medium transition-colors hover:text-primary ${
                    location.pathname === "/canteen-dashboard"
                      ? "text-primary"
                      : "text-muted-foreground"
                  }`}
                >
                  Dashboard
                </Link>

                <Link
                  to="/canteen-orders"
                  className={`text-sm font-medium transition-colors hover:text-primary ${
                    location.pathname === "/canteen-orders"
                      ? "text-primary"
                      : "text-muted-foreground"
                  }`}
                >
                  Manage Orders
                </Link>

                <Link
                  to="/canteen-analytics"
                  className={`text-sm font-medium transition-colors hover:text-primary ${
                    location.pathname === "/canteen-analytics"
                      ? "text-primary"
                      : "text-muted-foreground"
                  }`}
                >
                  Analytics
                </Link>
              </>
            ) : (
              <>
                <Link
                  to="/"
                  className={`text-sm font-medium transition-colors hover:text-primary ${
                    location.pathname === "/" ? "text-primary" : "text-muted-foreground"
                  }`}
                >
                  Home
                </Link>
                <Link
                  to="/menu"
                  className={`text-sm font-medium transition-colors hover:text-primary ${
                    location.pathname === "/menu" ? "text-primary" : "text-muted-foreground"
                  }`}
                >
                  Menu
                </Link>
                <Link
                  to="/orders"
                  className={`text-sm font-medium transition-colors hover:text-primary ${
                    location.pathname === "/orders" ? "text-primary" : "text-muted-foreground"
                  }`}
                >
                  My Orders
                </Link>
                <Link
                  to="/about"
                  className={`text-sm font-medium transition-colors hover:text-primary ${
                    location.pathname === "/about" ? "text-primary" : "text-muted-foreground"
                  }`}
                >
                  About
                </Link>
              </>
            )}
          </div>

          {/* 🎯 Right Controls */}
          <div className="flex items-center space-x-4">
            {/* 🛒 Cart (only for students) */}
            {user?.userType !== "staff" && (
              <Link to="/cart">
                <Button variant="outline" size="icon" className="relative">
                  <ShoppingCart className="h-5 w-5" />
                  {cartCount > 0 && (
                    <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-primary text-white text-xs flex items-center justify-center">
                      {cartCount}
                    </span>
                  )}
                </Button>
              </Link>
            )}

            {/* 🌙 Theme Toggle */}
            <Button
              variant="outline"
              size="icon"
              onClick={toggleTheme}
              title="Toggle Theme"
            >
              {theme === "light" ? (
                <Moon className="h-5 w-5" />
              ) : (
                <Sun className="h-5 w-5 text-yellow-400" />
              )}
            </Button>

            {/* 👤 User Section */}
            {user ? (
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-primary dark:text-secondary">
                  👋 {user.name?.split(" ")[0] || "User"}
                </span>

                {user?.userType === "staff" ? (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleLogout}
                    className="text-xs"
                  >
                    Logout
                  </Button>
                ) : (
                  <>
                    <Link to="/profile">
                      <Button variant="outline" size="icon" title="My Profile">
                        <Settings className="h-5 w-5" />
                      </Button>
                    </Link>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleLogout}
                      className="text-xs"
                    >
                      Logout
                    </Button>
                  </>
                )}
              </div>
            ) : (
              <Link to="/login">
                <Button variant="outline" size="icon">
                  <User className="h-5 w-5" />
                </Button>
              </Link>
            )}

            {/* 📱 Mobile Menu */}
            <Button variant="outline" size="icon" className="md:hidden">
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};
