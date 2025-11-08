// pages/OrderConfirmation.tsx
import { Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { CheckCircle, ArrowLeft, Clock } from 'lucide-react';

const OrderConfirmation = () => {
  const location = useLocation();
  const { orderTotal, orderNumber } = location.state || {};

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white py-10">
      <div className="container mx-auto px-4 max-w-2xl">
        <Card className="p-8 text-center">
          <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
          <h1 className="text-4xl font-bold text-green-700 mb-4">Order Confirmed! 🎉</h1>
          <p className="text-lg text-muted-foreground mb-6">
            Thank you for your order! Your food is being prepared.
          </p>

          <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-6">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Clock className="h-5 w-5 text-green-600" />
              <span className="font-semibold">Estimated Ready Time: 20-30 minutes</span>
            </div>
            <p className="text-sm text-green-700">
              We'll notify you when your order is ready for pickup at the canteen counter.
            </p>
          </div>

          {orderTotal && (
            <div className="mb-6 p-4 bg-gray-50 rounded-lg">
              <p className="font-semibold">Order Total: ₹{orderTotal}</p>
            </div>
          )}

          <div className="flex gap-4 justify-center">
            <Link to="/orders">
              <Button className="gradient-hero text-white">
                View My Orders
              </Button>
            </Link>
            <Link to="/menu">
              <Button variant="outline">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Menu
              </Button>
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default OrderConfirmation;