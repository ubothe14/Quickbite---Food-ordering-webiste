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
      <section className="relative overflow-hidden bg-gradient-to-br from-background via-muted/30 to-background">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZjk4MDAiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDE2djE2SDIwVjE2aDE2em0yLTJIMTh2MjBoMjBWMTR6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-40" />
        <div className="container mx-auto px-4 py-20 lg:py-28 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-fade-in">
              <div className="inline-block">
                <span className="bg-gradient-hero text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
                  🎓 Built for Students
                </span>
              </div>
              <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
                Skip the Line,{' '}
                <span className="bg-gradient-hero bg-clip-text text-transparent animate-pulse">
                  PreOrder
                </span>{' '}
                Your Food!
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Save time and avoid crowding with QuickBite. Order your favorite canteen meals from anywhere on campus, 
                skip the queue, and pick up when it's ready. <strong>Fast, easy, and made for students like you.</strong>
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/menu">
                  <Button size="lg" className="gradient-hero text-white hover:shadow-glow transition-all text-lg px-8 py-6">
                    🍔 Order Now
                  </Button>
                </Link>
                <Link to="/about">
                  <Button size="lg" variant="outline" className="text-lg px-8 py-6">
                    Learn More
                  </Button>
                </Link>
              </div>
              <div className="flex items-center gap-8 pt-4">
                <div className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-primary" />
                  <span className="text-sm font-medium">1000+ Students</span>
                </div>
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-secondary" />
                  <span className="text-sm font-medium">500+ Daily Orders</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-hero rounded-3xl opacity-20 blur-3xl animate-pulse" />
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
        <div className="absolute inset-0 bg-gradient-to-b from-muted/30 to-background" />
        <div className="container mx-auto px-4 relative">
          <div className="text-center mb-16">
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">Features</span>
            <h2 className="text-4xl lg:text-5xl font-bold mb-4 mt-2">Why Choose QuickBite?</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Designed specifically for college students to make campus dining effortless and enjoyable
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-8 hover-lift bg-gradient-card border-2 hover:border-primary/50 transition-all group">
              <div className="relative mb-6">
                <div className="h-20 w-20 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <img src={featureTime} alt="Save Time" className="h-12 w-12" />
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-3">Save Time</h3>
              <p className="text-muted-foreground leading-relaxed">
                Order between classes and pick up your food when it's ready. <strong>No more waiting</strong> in long lines during lunch rush.
              </p>
            </Card>
            <Card className="p-8 hover-lift bg-gradient-card border-2 hover:border-secondary/50 transition-all group">
              <div className="relative mb-6">
                <div className="h-20 w-20 rounded-2xl bg-gradient-to-br from-secondary/20 to-secondary/5 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <img src={featureOrder} alt="Easy Ordering" className="h-12 w-12" />
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-3">Easy Ordering</h3>
              <p className="text-muted-foreground leading-relaxed">
                Browse the full menu, customize your order, and pay online with <strong>just a few taps</strong> on your phone.
              </p>
            </Card>
            <Card className="p-8 hover-lift bg-gradient-card border-2 hover:border-accent/50 transition-all group">
              <div className="relative mb-6">
                <div className="h-20 w-20 rounded-2xl bg-gradient-to-br from-accent/20 to-accent/5 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <img src={featurePickup} alt="Quick Pickup" className="h-12 w-12" />
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-3">Quick Pickup</h3>
              <p className="text-muted-foreground leading-relaxed">
                Get notified when your order is ready. Just show your order ID and collect your <strong>fresh, hot meal</strong>.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-br from-muted/50 to-background relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAiIGhlaWdodD0iODAiIHZpZXdCb3g9IjAgMCA4MCA4MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZjk4MDAiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTAgMGg0MHY0MEgwVjB6bTQwIDQwaDQwdjQwSDQwVjQweiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />
        <div className="container mx-auto px-4 relative">
          <div className="rounded-3xl overflow-hidden shadow-2xl">
            <img 
              src={canteenInterior} 
              alt="College Canteen" 
              className="w-full h-64 object-cover"
            />
            <div className="bg-card/95 backdrop-blur p-12">
              <div className="grid md:grid-cols-4 gap-8 text-center">
                <div className="group">
                  <div className="text-5xl font-bold bg-gradient-hero bg-clip-text text-transparent mb-3 group-hover:scale-110 transition-transform">
                    5000+
                  </div>
                  <div className="text-muted-foreground font-medium">Orders Completed</div>
                  <div className="h-1 w-16 bg-gradient-hero rounded-full mx-auto mt-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="group">
                  <div className="text-5xl font-bold bg-gradient-hero bg-clip-text text-transparent mb-3 group-hover:scale-110 transition-transform">
                    50+
                  </div>
                  <div className="text-muted-foreground font-medium">Menu Items</div>
                  <div className="h-1 w-16 bg-gradient-hero rounded-full mx-auto mt-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="group">
                  <div className="text-5xl font-bold bg-gradient-hero bg-clip-text text-transparent mb-3 group-hover:scale-110 transition-transform">
                    10 min
                  </div>
                  <div className="text-muted-foreground font-medium">Avg Prep Time</div>
                  <div className="h-1 w-16 bg-gradient-hero rounded-full mx-auto mt-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="group">
                  <div className="flex items-center justify-center gap-2 mb-3">
                    <span className="text-5xl font-bold bg-gradient-hero bg-clip-text text-transparent group-hover:scale-110 transition-transform">
                      4.8
                    </span>
                    <Star className="h-8 w-8 text-secondary fill-secondary animate-pulse" />
                  </div>
                  <div className="text-muted-foreground font-medium">Average Rating</div>
                  <div className="h-1 w-16 bg-gradient-hero rounded-full mx-auto mt-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero opacity-5" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZjk4MDAiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzR2LTRoLTJ2NGgtNHYyaDR2NGgydi00aDR2LTJoLTR6bTAtMzBWMGgtMnY0aC00djJoNHY0aDJWNmg0VjRoLTR6TTYgMzR2LTRINHY0SDB2Mmg0djRoMnYtNGg0di0ySDZ6bTAtMzBWMEg0djRIMHYyaDRWNmgyVjZoNFY0SDZ6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-30" />
        <div className="container mx-auto px-4 text-center relative">
          <div className="max-w-4xl mx-auto">
            <div className="inline-block mb-6">
              <span className="bg-gradient-hero text-white px-6 py-3 rounded-full text-sm font-bold shadow-lg animate-pulse">
                🚀 Start Ordering Today
              </span>
            </div>
            <h2 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight">
              Ready to Skip the Queue?
            </h2>
            <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
              Join <strong>thousands of students</strong> who are already saving time and enjoying hassle-free campus dining with QuickBite
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link to="/menu">
                <Button size="lg" className="gradient-hero text-white hover:shadow-glow transition-all text-lg px-10 py-7">
                  Browse Menu 🍕
                </Button>
              </Link>
              <Link to="/signup">
                <Button size="lg" variant="outline" className="text-lg px-10 py-7 border-2 hover:border-primary">
                  Sign Up Free
                </Button>
              </Link>
            </div>
            <div className="mt-12 flex items-center justify-center gap-8 text-sm text-muted-foreground">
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
