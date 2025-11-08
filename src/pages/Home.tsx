import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Clock, ShoppingBag, Zap, Star, TrendingUp, Users, Award } from 'lucide-react';
import heroImage from '@/assets/hero-image.jpg';
import canteenInterior from '@/assets/canteen-interior.jpg';
import featureTime from '@/assets/feature-time.png';
import featureOrder from '@/assets/feature-order.png';
import featurePickup from '@/assets/feature-pickup.png';

const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-orange-100 via-orange-50 to-white">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZjk4MDAiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDE2djE2SDIwVjE2aDE2em0yLTJIMTh2MjBoMjBWMTR6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-20" />
        <div className="container mx-auto px-4 py-20 lg:py-28 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-fade-in">
              <div className="inline-block">
                <span className="bg-orange-200 text-orange-800 px-4 py-2 rounded-full text-sm font-semibold shadow-md">
                  🎓 Built for Students
                </span>
              </div>
              <h1 className="text-5xl lg:text-7xl font-bold leading-tight text-gray-900">
                Skip the Line,{' '}
                <span className="bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent animate-pulse">
                  PreOrder
                </span>{' '}
                Your Food!
              </h1>
              <p className="text-xl text-gray-700 leading-relaxed">
                Save time and avoid crowding with QuickBite. Order your favorite canteen meals from anywhere on campus, 
                skip the queue, and pick up when it's ready. <strong>Fast, easy, and made for students like you.</strong>
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/menu">
                  <Button size="lg" className="bg-gradient-to-r from-orange-500 to-red-500 text-white hover:shadow-lg transition-all text-lg px-8 py-6">
                    🍔 Order Now
                  </Button>
                </Link>
                <Link to="/about">
                  <Button size="lg" variant="outline" className="text-lg px-8 py-6 border-2 border-orange-400 text-orange-700 hover:bg-orange-50">
                    Learn More
                  </Button>
                </Link>
              </div>
              <div className="flex items-center gap-8 pt-4">
                <div className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-orange-500" />
                  <span className="text-sm font-medium text-gray-800">1000+ Students</span>
                </div>
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-orange-600" />
                  <span className="text-sm font-medium text-gray-800">500+ Daily Orders</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-orange-400 rounded-3xl opacity-10 blur-3xl animate-pulse" />
              <div className="relative rounded-3xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-300">
                <img
                  src={heroImage}
                  alt="Students ordering food"
                  className="w-full h-auto"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6">
                  <div className="flex items-center gap-2 text-white">
                    <Award className="h-5 w-5" />
                    <span className="font-semibold">Trusted by 5000+ orders</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-orange-50 to-white" />
        <div className="container mx-auto px-4 relative">
          <div className="text-center mb-16">
            <span className="text-orange-600 font-semibold text-sm uppercase tracking-wider">Features</span>
            <h2 className="text-4xl lg:text-5xl font-bold mb-4 mt-2 text-gray-900">Why Choose QuickBite?</h2>
            <p className="text-gray-700 text-lg max-w-2xl mx-auto">
              Designed specifically for college students to make campus dining effortless and enjoyable
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-8 hover:scale-105 bg-white border-2 hover:border-orange-400 transition-all group shadow-md">
              <div className="relative mb-6">
                <div className="h-20 w-20 rounded-2xl bg-orange-100 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <img src={featureTime} alt="Save Time" className="h-12 w-12" />
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-3 text-gray-900">Save Time</h3>
              <p className="text-gray-600 leading-relaxed">
                Order between classes and pick up your food when it's ready. <strong>No more waiting</strong> in long lines during lunch rush.
              </p>
            </Card>
            <Card className="p-8 hover:scale-105 bg-white border-2 hover:border-orange-400 transition-all group shadow-md">
              <div className="relative mb-6">
                <div className="h-20 w-20 rounded-2xl bg-orange-100 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <img src={featureOrder} alt="Easy Ordering" className="h-12 w-12" />
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-3 text-gray-900">Easy Ordering</h3>
              <p className="text-gray-600 leading-relaxed">
                Browse the full menu, customize your order, and pay online with <strong>just a few taps</strong> on your phone.
              </p>
            </Card>
            <Card className="p-8 hover:scale-105 bg-white border-2 hover:border-orange-400 transition-all group shadow-md">
              <div className="relative mb-6">
                <div className="h-20 w-20 rounded-2xl bg-orange-100 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <img src={featurePickup} alt="Quick Pickup" className="h-12 w-12" />
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-3 text-gray-900">Quick Pickup</h3>
              <p className="text-gray-600 leading-relaxed">
                Get notified when your order is ready. Just show your order ID and collect your <strong>fresh, hot meal</strong>.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-br from-orange-50 to-white relative overflow-hidden">
        <div className="container mx-auto px-4 relative">
          <div className="rounded-3xl overflow-hidden shadow-2xl">
            <img 
              src={canteenInterior} 
              alt="College Canteen" 
              className="w-full h-64 object-cover"
            />
            <div className="bg-white/90 backdrop-blur p-12">
              <div className="grid md:grid-cols-4 gap-8 text-center">
                <div className="group">
                  <div className="text-5xl font-bold text-orange-600 mb-3 group-hover:scale-110 transition-transform">
                    5000+
                  </div>
                  <div className="text-gray-700 font-medium">Orders Completed</div>
                </div>
                <div className="group">
                  <div className="text-5xl font-bold text-orange-600 mb-3 group-hover:scale-110 transition-transform">
                    50+
                  </div>
                  <div className="text-gray-700 font-medium">Menu Items</div>
                </div>
                <div className="group">
                  <div className="text-5xl font-bold text-orange-600 mb-3 group-hover:scale-110 transition-transform">
                    10 min
                  </div>
                  <div className="text-gray-700 font-medium">Avg Prep Time</div>
                </div>
                <div className="group">
                  <div className="flex items-center justify-center gap-2 mb-3">
                    <span className="text-5xl font-bold text-orange-600 group-hover:scale-110 transition-transform">
                      4.8
                    </span>
                    <Star className="h-8 w-8 text-yellow-500 fill-yellow-500" />
                  </div>
                  <div className="text-gray-700 font-medium">Average Rating</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden bg-orange-50">
        <div className="container mx-auto px-4 text-center relative">
          <div className="max-w-4xl mx-auto">
            <div className="inline-block mb-6">
              <span className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-3 rounded-full text-sm font-bold shadow-lg animate-pulse">
                🚀 Start Ordering Today
              </span>
            </div>
            <h2 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight text-gray-900">
              Ready to Skip the Queue?
            </h2>
            <p className="text-xl text-gray-700 mb-10 max-w-2xl mx-auto leading-relaxed">
              Join <strong>thousands of students</strong> who are already saving time and enjoying hassle-free campus dining with QuickBite
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link to="/menu">
                <Button size="lg" className="bg-gradient-to-r from-orange-500 to-red-500 text-white hover:shadow-lg transition-all text-lg px-10 py-7">
                  Browse Menu 🍕
                </Button>
              </Link>
              <Link to="/signup">
                <Button size="lg" variant="outline" className="text-lg px-10 py-7 border-2 border-orange-500 text-orange-700 hover:bg-orange-100">
                  Sign Up Free
                </Button>
              </Link>
            </div>
            <div className="mt-12 flex items-center justify-center gap-8 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-green-500" />
                <span>No Credit Card Required</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-green-500" />
                <span>Free to Use</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-green-500" />
                <span>Quick Setup</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
