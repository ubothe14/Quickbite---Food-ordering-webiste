import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartProvider } from "@/context/CartContext";
import { Navbar } from "@/components/Navbar";
import CanteenDashboard from "@/pages/CanteenDashboard";
import CanteenOrders from "@/pages/CanteenOrders";
import CanteenAnalytics from "@/pages/CanteenAnalytics";
import AdminSalesDashboard from "@/pages/AdminSalesDashboard";
import OrderTracking from "@/pages/OrderTracking";
import OrderTracker from "@/pages/OrderTracker";
import Home from "@/pages/Home";
import Menu from "@/pages/Menu";
import Cart from "@/pages/Cart";
import Checkout from "@/pages/Checkout";
import Orders from "@/pages/Orders";
import Login from "@/pages/Login";
import Signup from "@/pages/Signup";
import About from "@/pages/About";
import Profile from "@/pages/Profile";  // ✅ Add this line
import NotFound from "@/pages/NotFound";
import { Footer } from "@/components/Footer";


const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <CartProvider>
        <BrowserRouter>
          <Navbar />
          <main className="min-h-screen">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/menu" element={<Menu />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/orders" element={<Orders />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/about" element={<About />} />
              <Route path="/profile" element={<Profile />} />  {/* ✅ Correct place */}
              <Route path="/canteen-dashboard" element={<CanteenDashboard />} />
              <Route path="/canteen-orders" element={<CanteenOrders />} />
<Route path="/canteen-analytics" element={<CanteenAnalytics />} />
<Route path="/admin-dashboard" element={<AdminSalesDashboard />} />
<Route path="/track-order" element={<OrderTracker />} />
<Route path="/track-orders" element={<OrderTracking />} />
<Route path="/orders" element={<Orders />} />

              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
          <Toaster />
          <Sonner />
        </BrowserRouter>
      </CartProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
