import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { CheckCircle, Clock, Package, ChefHat } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { toast } from "sonner";

const OrderTracker = () => {
  const [order, setOrder] = useState<any>(null);
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState("Placed");

  useEffect(() => {
    const savedOrder = JSON.parse(localStorage.getItem("activeOrder") || "null");
    if (savedOrder) {
      setOrder(savedOrder);
      setStatus(savedOrder.status || "Placed");
    } else {
      toast.info("No active order found! Please place one first.");
    }
  }, []);

  // Simulate live progress updates
  useEffect(() => {
    let interval: any;
    if (order) {
      interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setStatus("Completed");
            toast.success("✅ Your order is ready for pickup!");
            return 100;
          }
          if (prev < 25) setStatus("Placed");
          else if (prev < 50) setStatus("Preparing");
          else if (prev < 75) setStatus("Ready for Pickup");
          else setStatus("Completed");
          return prev + 10;
        });
      }, 2000);
    }
    return () => clearInterval(interval);
  }, [order]);

  if (!order) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-orange-50 dark:bg-gray-900">
        <Card className="p-8 text-center shadow-lg">
          <h2 className="text-xl font-semibold mb-2">No Active Orders</h2>
          <p className="text-muted-foreground mb-4">
            You don’t have any current orders being tracked.
          </p>
          <Button onClick={() => (window.location.href = "/orders")}>
            View My Orders
          </Button>
        </Card>
      </div>
    );
  }

  const statusIcons: any = {
    Placed: <Clock className="text-blue-500" />,
    Preparing: <ChefHat className="text-yellow-500" />,
    "Ready for Pickup": <Package className="text-orange-500" />,
    Completed: <CheckCircle className="text-green-500" />,
  };

  const steps = ["Placed", "Preparing", "Ready for Pickup", "Completed"];

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white dark:from-gray-900 dark:to-gray-800 py-10 transition-colors">
      <div className="container mx-auto px-4 max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <h1 className="text-4xl font-bold bg-gradient-hero bg-clip-text text-transparent">
            🚚 Order Tracker
          </h1>
          <p className="text-muted-foreground mt-2">
            Track your order’s progress in real time.
          </p>
        </motion.div>

        <Card className="p-8 shadow-xl border-2 border-orange-100 dark:border-gray-700">
          <h2 className="text-2xl font-semibold mb-4">
            Order #{order.id || "QB12345"}
          </h2>
          <p className="text-muted-foreground mb-6">
            Estimated Pickup: <strong>{order.pickupTime || "10-15 mins"}</strong>
          </p>

          {/* Progress Bar */}
          <Progress value={progress} className="h-4 mb-6" />
          <div className="flex justify-between text-sm font-medium text-muted-foreground mb-8">
            <span>Placed</span>
            <span>Preparing</span>
            <span>Ready</span>
            <span>Completed</span>
          </div>

          {/* Status Icons */}
          <div className="flex justify-around items-center mb-8">
            {steps.map((step, idx) => (
              <motion.div
                key={idx}
                className={`flex flex-col items-center ${
                  status === step ? "text-primary" : "text-muted-foreground"
                }`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: idx * 0.2 }}
              >
                <div
                  className={`p-3 rounded-full border-2 ${
                    status === step
                      ? "border-orange-500 bg-orange-100"
                      : "border-gray-300 dark:border-gray-700"
                  }`}
                >
                  {statusIcons[step]}
                </div>
                <span className="mt-2 text-sm">{step}</span>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="text-center mt-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <h3 className="text-lg font-bold mb-2">
              Current Status:{" "}
              <span className="text-orange-600 dark:text-orange-400">
                {status}
              </span>
            </h3>
            <p className="text-muted-foreground mb-6">
              Stay tuned! Your order will be ready soon.
            </p>
            {status === "Completed" && (
              <Button
                onClick={() => {
                  localStorage.removeItem("activeOrder");
                  window.location.href = "/orders";
                }}
                className="gradient-hero text-white"
              >
                View My Orders
              </Button>
            )}
          </motion.div>
        </Card>
      </div>
    </div>
  );
};

export default OrderTracker;
