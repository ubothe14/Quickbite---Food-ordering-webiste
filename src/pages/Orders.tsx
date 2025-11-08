import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Clock, CheckCircle2, Package } from 'lucide-react';

const mockOrders = [
  {
    id: 'ORD001',
    items: ['Paneer Butter Masala', 'Naan', 'Cold Coffee'],
    total: 170,
    status: 'preparing' as const,
    pickupTime: '1:30 PM',
    createdAt: new Date('2025-01-20T13:00:00'),
  },
  {
    id: 'ORD002',
    items: ['Veg Thali', 'Gulab Jamun'],
    total: 130,
    status: 'ready' as const,
    pickupTime: '12:45 PM',
    createdAt: new Date('2025-01-20T12:30:00'),
  },
  {
    id: 'ORD003',
    items: ['Samosa', 'Tea'],
    total: 25,
    status: 'completed' as const,
    pickupTime: '11:00 AM',
    createdAt: new Date('2025-01-19T10:45:00'),
  },
];

const statusConfig = {
  preparing: {
    label: 'Preparing',
    icon: Clock,
    color: 'bg-secondary text-secondary-foreground',
  },
  ready: {
    label: 'Ready for Pickup',
    icon: Package,
    color: 'bg-primary text-primary-foreground',
  },
  completed: {
    label: 'Completed',
    icon: CheckCircle2,
    color: 'bg-accent text-accent-foreground',
  },
};

const Orders = () => {
  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-4xl font-bold mb-8">My Orders</h1>

        <div className="space-y-4">
          {mockOrders.map((order) => {
            const config = statusConfig[order.status];
            const StatusIcon = config.icon;

            return (
              <Card key={order.id} className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-semibold mb-1">Order #{order.id}</h3>
                    <p className="text-sm text-muted-foreground">
                      {order.createdAt.toLocaleDateString()} at{' '}
                      {order.createdAt.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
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
                      <li key={index}>• {item}</li>
                    ))}
                  </ul>
                </div>

                <div className="flex justify-between items-center border-t pt-4">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Pickup Time</p>
                    <p className="font-medium">{order.pickupTime}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground mb-1">Total</p>
                    <p className="text-xl font-bold text-primary">₹{order.total}</p>
                  </div>
                </div>

                {order.status === 'completed' && (
                  <Button variant="outline" className="w-full mt-4">
                    Reorder
                  </Button>
                )}
              </Card>
            );
          })}
        </div>

        {mockOrders.length === 0 && (
          <div className="text-center py-12">
            <Package className="h-24 w-24 mx-auto mb-4 text-muted-foreground" />
            <h2 className="text-2xl font-bold mb-2">No orders yet</h2>
            <p className="text-muted-foreground">Start ordering to see your order history here!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;
