import { useEffect, useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { Clock, ChefHat, Package, CheckCircle } from "lucide-react";

const statusSteps = ["Placed", "Preparing", "Ready for Pickup", "Completed"];

const CanteenOrders = () => {
  const [orders, setOrders] = useState<any[]>([]);

  // ✅ Load mock or saved orders
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("canteenOrders") || "[]");
    if (stored.length > 0) {
      setOrders(stored);
    } else {
      const mock = [
        {
          id: "QB1001",
          name: "Utkarsh Bothe",
          items: ["Pav Bhaji", "Cold Coffee"],
          total: 160,
          status: "Placed",
          time: "12:40 PM",
        },
        {
          id: "QB1002",
          name: "Riya Deshmukh",
          items: ["Masala Dosa", "Lassi"],
          total: 130,
          status: "Preparing",
          time: "12:50 PM",
        },
      ];
      localStorage.setItem("canteenOrders", JSON.stringify(mock));
      setOrders(mock);
    }
  }, []);

  // ✅ Update order status
  const updateStatus = (orderId: string) => {
    setOrders((prev) =>
      prev.map((order) => {
        if (order.id === orderId) {
          const currentStep = statusSteps.indexOf(order.status);
          const nextStatus =
            currentStep < statusSteps.length - 1
              ? statusSteps[currentStep + 1]
              : "Completed";
          const updatedOrder = { ...order, status: nextStatus };

          // 🔄 Save to localStorage
          localStorage.setItem(
            "canteenOrders",
            JSON.stringify(
              prev.map((o) => (o.id === orderId ? updatedOrder : o))
            )
          );

          // ✅ Update active order for student
          localStorage.setItem("activeOrder", JSON.stringify(updatedOrder));

          toast.success(`Order #${order.id} updated to "${nextStatus}"`);
          return updatedOrder;
        }
        return order;
      })
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white dark:from-gray-900 dark:to-gray-800 py-10 transition-colors">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex justify-between items-center mb-10"
        >
          <h1 className="text-4xl font-bold bg-gradient-hero bg-clip-text text-transparent">
            🍽️ Canteen Order Management
          </h1>
          <Button
            variant="outline"
            onClick={() => {
              toast.info("Orders refreshed!");
              const stored = JSON.parse(
                localStorage.getItem("canteenOrders") || "[]"
              );
              setOrders(stored);
            }}
          >
            Refresh Orders
          </Button>
        </motion.div>

        {orders.length === 0 ? (
          <Card className="p-8 text-center shadow-lg">
            <p className="text-lg text-muted-foreground">
              No current orders to display.
            </p>
          </Card>
        ) : (
          <div className="grid lg:grid-cols-2 gap-6">
            {orders.map((order, idx) => (
              <motion.div
                key={order.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
              >
                <Card
                  className={`p-6 border-l-4 ${
                    order.status === "Completed"
                      ? "border-green-500"
                      : order.status === "Ready for Pickup"
                      ? "border-orange-500"
                      : order.status === "Preparing"
                      ? "border-yellow-500"
                      : "border-gray-300"
                  }`}
                >
                  <CardHeader>
                    <div className="flex justify-between items-center">
                      <CardTitle className="text-xl font-bold">
                        Order #{order.id}
                      </CardTitle>
                      <span className="text-sm text-muted-foreground">
                        ⏰ {order.time}
                      </span>
                    </div>
                  </CardHeader>

                  <CardContent>
                    <p className="font-semibold mb-2">
                      👤 Customer:{" "}
                      <span className="text-orange-600">{order.name}</span>
                    </p>
                    <ul className="list-disc list-inside text-muted-foreground mb-4">
                      {order.items.map((item: string, i: number) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>

                    <div className="flex justify-between items-center mb-4">
                      <p className="font-semibold text-lg">
                        💰 ₹{order.total}
                      </p>
                      <div
                        className={`flex items-center gap-2 text-sm font-medium ${
                          order.status === "Completed"
                            ? "text-green-600"
                            : "text-orange-600"
                        }`}
                      >
                        {order.status === "Placed" && <Clock className="h-4 w-4" />}
                        {order.status === "Preparing" && (
                          <ChefHat className="h-4 w-4" />
                        )}
                        {order.status === "Ready for Pickup" && (
                          <Package className="h-4 w-4" />
                        )}
                        {order.status === "Completed" && (
                          <CheckCircle className="h-4 w-4" />
                        )}
                        {order.status}
                      </div>
                    </div>

                    <Button
                      disabled={order.status === "Completed"}
                      onClick={() => updateStatus(order.id)}
                      className={`w-full ${
                        order.status === "Completed"
                          ? "bg-gray-400 cursor-not-allowed"
                          : "gradient-hero text-white"
                      }`}
                    >
                      {order.status === "Completed"
                        ? "✅ Completed"
                        : "Next Stage →"}
                    </Button>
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

export default CanteenOrders;
