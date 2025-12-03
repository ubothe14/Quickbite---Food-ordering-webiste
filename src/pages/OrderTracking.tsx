import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { Clock, CheckCircle, Loader2, Package } from "lucide-react";

interface Order {
  id: string;
  items: { name: string; quantity: number; price: number }[];
  total: number;
  status: "Placed" | "Preparing" | "Ready" | "Completed";
  timestamp: string;
}

const getProgressValue = (status: string) => {
  switch (status) {
    case "Placed":
      return 25;
    case "Preparing":
      return 50;
    case "Ready":
      return 75;
    case "Completed":
      return 100;
    default:
      return 0;
  }
};

const statusColor: Record<string, string> = {
  Placed: "bg-blue-500",
  Preparing: "bg-yellow-500",
  Ready: "bg-orange-500",
  Completed: "bg-green-600",
};

const statusIcon: Record<string, JSX.Element> = {
  Placed: <Package className="h-5 w-5 text-blue-500" />,
  Preparing: <Loader2 className="h-5 w-5 text-yellow-500 animate-spin" />,
  Ready: <Clock className="h-5 w-5 text-orange-500" />,
  Completed: <CheckCircle className="h-5 w-5 text-green-500" />,
};

const OrderTracking = () => {
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    const storedOrders = JSON.parse(localStorage.getItem("orders") || "[]");
    const activeUser = JSON.parse(localStorage.getItem("activeUser") || "{}");

    const userOrders = storedOrders.filter(
      (order: Order) => order.student === activeUser.email
    );

    setOrders(userOrders);
  }, []);

  const handleRefresh = () => {
    toast.success("🔄 Orders refreshed!");
    const storedOrders = JSON.parse(localStorage.getItem("orders") || "[]");
    const activeUser = JSON.parse(localStorage.getItem("activeUser") || "{}");
    const userOrders = storedOrders.filter(
      (order: Order) => order.student === activeUser.email
    );
    setOrders(userOrders);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-white dark:from-[#1A1A1A] dark:to-[#0D0D0D] py-10 transition-colors">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-orange-600 dark:text-orange-400">
            My Orders 📦
          </h1>
          <Button variant="outline" onClick={handleRefresh}>
            Refresh
          </Button>
        </div>

        {orders.length === 0 ? (
          <div className="text-center py-20 text-gray-500 dark:text-gray-400">
            No orders found. Try placing one from the <strong>Menu</strong> 🍴
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {orders.map((order) => (
              <motion.div
                key={order.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                <Card className="shadow-md hover:shadow-lg transition-all border-orange-100 dark:border-gray-800">
                  <CardHeader className="flex flex-col gap-1">
                    <div className="flex justify-between items-center">
                      <CardTitle className="text-lg font-semibold text-orange-600 dark:text-orange-400">
                        Order #{order.id}
                      </CardTitle>
                      <Badge
                        className={`${statusColor[order.status]} text-white`}
                      >
                        {order.status}
                      </Badge>
                    </div>
                    <span className="text-sm text-muted-foreground">
                      Placed on {new Date(order.timestamp).toLocaleString()}
                    </span>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    {/* Order Items */}
                    <div>
                      {order.items.map((item, index) => (
                        <div
                          key={index}
                          className="flex justify-between text-sm border-b border-border py-1"
                        >
                          <span>
                            {item.name} × {item.quantity}
                          </span>
                          <span>₹{item.price * item.quantity}</span>
                        </div>
                      ))}
                    </div>

                    {/* Total */}
                    <div className="flex justify-between font-semibold text-lg pt-2">
                      <span>Total:</span>
                      <span>₹{order.total}</span>
                    </div>

                    {/* Status & Progress */}
                    <div className="pt-4">
                      <div className="flex items-center gap-2 mb-2">
                        {statusIcon[order.status]}
                        <span className="font-medium">{order.status}</span>
                      </div>
                      <Progress
                        value={getProgressValue(order.status)}
                        className="h-2 bg-gray-200 dark:bg-gray-700"
                      />
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderTracking;
