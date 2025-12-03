import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Clock, CheckCircle2, Package } from "lucide-react";
import { useOrders } from "@/hooks/useOrders";
import { useCart } from "@/hooks/useCart";
import { toast } from "sonner";

const statusConfig = {
  placed: {
    label: "Placed",
    icon: Clock,
    color:
      "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300",
  },
  preparing: {
    label: "Preparing",
    icon: Clock,
    color: "bg-secondary text-secondary-foreground",
  },
  ready: {
    label: "Ready for Pickup",
    icon: Package,
    color: "bg-primary text-primary-foreground",
  },
  completed: {
    label: "Completed",
    icon: CheckCircle2,
    color: "bg-accent text-accent-foreground",
  },
};

const Orders = () => {
  const { orders } = useOrders();
  const { addItem } = useCart();

  const handleReorder = (order: typeof orders[0]) => {
    order.items.forEach((item) => {
      for (let i = 0; i < item.quantity; i++) {
        addItem(item);
      }
    });
    toast.success("Items added to cart!");
  };

  return (
    <div className="min-h-screen py-8 bg-gradient-to-b from-orange-50 to-white dark:from-[#111] dark:to-[#000] text-foreground transition-colors">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-4xl font-bold mb-8 text-orange-600 dark:text-orange-400">
          My Orders
        </h1>

        {orders.length === 0 ? (
          <div className="text-center py-12">
            <Package className="h-24 w-24 mx-auto mb-4 text-muted-foreground" />
            <h2 className="text-2xl font-bold mb-2">No orders yet</h2>
            <p className="text-muted-foreground">
              Start ordering to see your order history here!
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => {
              const config =
                statusConfig[order.status?.toLowerCase()] ||
                statusConfig["placed"];
              const StatusIcon = config.icon;

              return (
                <Card key={order.id} className="p-6 bg-card border-border shadow-md">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-semibold mb-1">
                        Order #{order.id}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {order.createdAt
                          ? new Date(order.createdAt).toLocaleDateString()
                          : "Unknown date"}{" "}
                        at{" "}
                        {order.createdAt
                          ? new Date(order.createdAt).toLocaleTimeString([], {
                              hour: "2-digit",
                              minute: "2-digit",
                            })
                          : ""}
                      </p>
                    </div>
                    <Badge className={config.color}>
                      <StatusIcon className="h-4 w-4 mr-1" />
                      {config.label}
                    </Badge>
                  </div>

                  <div className="mb-4">
                    <h4 className="font-medium mb-2">Items:</h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      {order.items.map((item, index) => (
                        <li key={index}>
                          • {item.name} × {item.quantity}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex justify-between items-center border-t border-border pt-4">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">
                        Pickup Time
                      </p>
                      <p className="font-medium">{order.pickupTime}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-muted-foreground mb-1">Total</p>
                      <p className="text-xl font-bold text-orange-600 dark:text-orange-400">
                        ₹{order.total}
                      </p>
                    </div>
                  </div>

                  {order.status === "completed" && (
                    <Button
                      variant="outline"
                      className="w-full mt-4"
                      onClick={() => handleReorder(order)}
                    >
                      Reorder
                    </Button>
                  )}
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;
