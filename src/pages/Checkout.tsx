import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useCart } from "@/hooks/useCart";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import {
  CreditCard,
  Smartphone,
  Wallet,
  ArrowLeft,
  Loader2,
  CheckCircle,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useOrders } from "@/hooks/useOrders";

const Checkout = () => {
  const { items, total, clearCart } = useCart();
  const { addOrder } = useOrders();
  const [paymentMethod, setPaymentMethod] = useState("");
  const [details, setDetails] = useState({});
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const navigate = useNavigate();

  const gst = total * 0.05;
  const grandTotal = total + gst;

  useEffect(() => {
    if (items.length === 0) {
      navigate("/cart");
    }
  }, [items, navigate]);

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!paymentMethod) {
      toast.error("Please select a payment method");
      return;
    }

    if (paymentMethod === "upi" && !details.upi) {
      toast.error("Please enter UPI ID");
      return;
    }

    if (
      paymentMethod === "card" &&
      (!details.cardNumber || !details.expiry || !details.cvv)
    ) {
      toast.error("Please fill all card details");
      return;
    }

    setIsProcessing(true);
    toast.info("Processing payment...");

    try {
      await new Promise((resolve) => setTimeout(resolve, 3000));

      setIsProcessing(false);
      setIsSuccess(true);
      toast.success("Payment successful! Order confirmed.");

      const newOrder = {
        id: Date.now(),
        items,
        total: grandTotal.toFixed(2),
        status: "Placed",
        pickupTime: new Date(Date.now() + 15 * 60000).toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
        createdAt: new Date(),
      };
      addOrder(newOrder);

      setTimeout(() => {
        clearCart();
        navigate("/orders", {
          state: {
            message: "Order placed successfully!",
            orderTotal: grandTotal,
          },
        });
      }, 2000);
    } catch (error) {
      setIsProcessing(false);
      toast.error("Payment failed. Please try again.");
    }
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white dark:from-[#111] dark:to-[#000] flex items-center justify-center transition-colors">
        <div className="text-center text-foreground">
          <h2 className="text-2xl font-bold mb-2">No items in cart</h2>
          <p className="text-muted-foreground mb-6">
            Please add items to your cart first
          </p>
          <Link to="/menu">
            <Button className="gradient-hero text-white">Browse Menu</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white dark:from-[#111] dark:to-[#000] text-foreground py-10 transition-colors">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-4xl font-bold text-orange-600 dark:text-orange-400">
            Checkout
          </h1>
          <Link
            to="/cart"
            className="text-sm text-orange-500 dark:text-orange-400 hover:underline flex items-center gap-1"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Cart
          </Link>
        </div>

        {/* Order Summary */}
        <Card className="p-6 mb-8 bg-card border-border shadow-md">
          <h2 className="text-xl font-semibold mb-4 text-foreground">
            Order Summary
          </h2>
          <div className="space-y-2 mb-4">
            {items.map((item) => (
              <div key={item.id} className="flex justify-between text-sm">
                <span>{item.name} × {item.quantity}</span>
                <span>₹{(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className="border-t pt-2 text-sm space-y-1 border-border">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>₹{total.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>GST (5%)</span>
              <span>₹{gst.toFixed(2)}</span>
            </div>
            <div className="flex justify-between font-bold text-lg pt-1 border-t border-border">
              <span>Total</span>
              <span className="text-orange-600 dark:text-orange-400">
                ₹{grandTotal.toFixed(2)}
              </span>
            </div>
          </div>
        </Card>

        {/* Payment Section */}
        <Card className="p-6 mb-8 relative overflow-hidden bg-card border-border shadow-md">
          <AnimatePresence>
            {isProcessing && (
              <motion.div
                className="absolute inset-0 bg-background/80 backdrop-blur-sm flex flex-col items-center justify-center z-10"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <Loader2 className="h-10 w-10 text-orange-600 animate-spin mb-4" />
                <p className="font-medium text-orange-700 dark:text-orange-400">
                  Processing Payment...
                </p>
              </motion.div>
            )}

            {isSuccess && (
              <motion.div
                className="absolute inset-0 bg-background/90 backdrop-blur-sm flex flex-col items-center justify-center z-10"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <CheckCircle className="h-12 w-12 text-green-600 mb-2" />
                <h2 className="text-xl font-bold text-green-700 dark:text-green-400">
                  Payment Successful 🎉
                </h2>
                <p className="text-muted-foreground">Redirecting to orders...</p>
              </motion.div>
            )}
          </AnimatePresence>

          <h2 className="text-xl font-semibold mb-4 text-foreground">
            Choose Payment Method
          </h2>

          <div className="grid md:grid-cols-3 gap-4 mb-6">
            <Button
              type="button"
              variant={paymentMethod === "upi" ? "default" : "outline"}
              onClick={() => setPaymentMethod("upi")}
              className={`h-16 ${
                paymentMethod === "upi"
                  ? "gradient-hero text-white"
                  : "dark:border-gray-700"
              }`}
            >
              <Smartphone className="h-5 w-5 mr-2" /> UPI
            </Button>

            <Button
              type="button"
              variant={paymentMethod === "card" ? "default" : "outline"}
              onClick={() => setPaymentMethod("card")}
              className={`h-16 ${
                paymentMethod === "card"
                  ? "gradient-hero text-white"
                  : "dark:border-gray-700"
              }`}
            >
              <CreditCard className="h-5 w-5 mr-2" /> Card Payment
            </Button>

            <Button
              type="button"
              variant={paymentMethod === "cash" ? "default" : "outline"}
              onClick={() => setPaymentMethod("cash")}
              className={`h-16 ${
                paymentMethod === "cash"
                  ? "gradient-hero text-white"
                  : "dark:border-gray-700"
              }`}
            >
              <Wallet className="h-5 w-5 mr-2" /> Cash on Pickup
            </Button>
          </div>

          <form onSubmit={handlePayment} className="space-y-4">
            {paymentMethod === "upi" && (
              <motion.div
                className="space-y-2"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <label className="text-sm font-medium">Enter UPI ID</label>
                <Input
                  type="text"
                  placeholder="example@upi"
                  required
                  value={details.upi || ""}
                  onChange={(e) =>
                    setDetails({ ...details, upi: e.target.value })
                  }
                />
              </motion.div>
            )}

            {paymentMethod === "card" && (
              <motion.div
                className="space-y-3"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div>
                  <label className="text-sm font-medium">Card Number</label>
                  <Input
                    type="text"
                    placeholder="XXXX XXXX XXXX XXXX"
                    required
                    value={details.cardNumber || ""}
                    onChange={(e) =>
                      setDetails({ ...details, cardNumber: e.target.value })
                    }
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium">Expiry Date</label>
                    <Input
                      type="text"
                      placeholder="MM/YY"
                      required
                      value={details.expiry || ""}
                      onChange={(e) =>
                        setDetails({ ...details, expiry: e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">CVV</label>
                    <Input
                      type="password"
                      placeholder="123"
                      required
                      value={details.cvv || ""}
                      onChange={(e) =>
                        setDetails({ ...details, cvv: e.target.value })
                      }
                    />
                  </div>
                </div>
              </motion.div>
            )}

            {paymentMethod === "cash" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <p className="text-muted-foreground p-4 bg-orange-50 dark:bg-[#1F1F1F] rounded-lg border border-orange-200 dark:border-gray-700">
                  💰 Pay in cash when you collect your food at the canteen counter.
                </p>
              </motion.div>
            )}

            <Button
              type="submit"
              disabled={isProcessing || isSuccess}
              className="w-full gradient-hero text-white hover:shadow-glow transition-all py-6 text-lg font-semibold mt-6"
              size="lg"
            >
              {isProcessing ? (
                <>
                  <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                  Processing Payment...
                </>
              ) : isSuccess ? (
                <>
                  <CheckCircle className="h-5 w-5 mr-2" />
                  Payment Successful!
                </>
              ) : (
                `Confirm & Pay ₹${grandTotal.toFixed(2)}`
              )}
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
};

export default Checkout;
