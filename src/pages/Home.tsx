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
    <div className="min-h-screen bg-background text-foreground transition-colors duration-500">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-orange-100 via-orange-50 to-background dark:from-orange-950 dark:via-background dark:to-background">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZjk4MDAiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDE2djE2SDIwVjE2aDE2em0yLTJIMTh2MjBoMjBWMTR6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-10 dark:opacity-5" />
        <div className="container mx-auto px-4 py-20 lg:py-28 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-fade-in">
              <div className="inline-block">
                <span className="bg-orange-200 dark:bg-orange-800/30 text-orange-800 dark:text-orange-300 px-4 py-2 rounded-full text-sm font-semibold shadow-md">
                  🎓 Built for Students
                </span>
              </div>
              <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
                Skip the Line,{' '}
                <span className="bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent animate-pulse">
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
                  <Button size="lg" variant="outline" className="text-lg px-8 py-6 border-2 border-orange-400 text-orange-700 dark:text-orange-300 hover:bg-orange-50 dark:hover:bg-orange-900/20">
                    Learn More
                  </Button>
                </Link>
              </div>
              <div className="flex items-center gap-8 pt-4 text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-orange-500" />
                  <span className="text-sm font-medium">1000+ Students</span>
                </div>
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-orange-600" />
                  <span className="text-sm font-medium">500+ Daily Orders</span>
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
      <section className="py-20 bg-background transition-colors duration-500">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-orange-600 font-semibold text-sm uppercase tracking-wider">Features</span>
            <h2 className="text-4xl lg:text-5xl font-bold mb-4 mt-2">Why Choose QuickBite?</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Designed specifically for college students to make campus dining effortless and enjoyable
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[ 
              { title: "Save Time", img: featureTime, desc: "Order between classes and pick up your food when it's ready. No more waiting in long lines.", },
              { title: "Easy Ordering", img: featureOrder, desc: "Browse the full menu, customize your order, and pay online with just a few taps.", },
              { title: "Quick Pickup", img: featurePickup, desc: "Get notified when your order is ready. Just show your ID and collect your fresh meal.", },
            ].map((f, i) => (
              <Card key={i} className="p-8 bg-card border-2 hover:border-orange-400 transition-all group shadow-md">
                <div className="h-20 w-20 rounded-2xl bg-orange-100 dark:bg-orange-900 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <img src={f.img} alt={f.title} className="h-12 w-12" />
                </div>
                <h3 className="text-2xl font-bold mb-3">{f.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{f.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-br from-orange-50 to-background dark:from-orange-950 dark:to-background">
        <div className="container mx-auto px-4">
          <div className="rounded-3xl overflow-hidden shadow-2xl">
            <img 
              src={canteenInterior} 
              alt="College Canteen" 
              className="w-full h-64 object-cover"
            />
            <div className="bg-card/80 backdrop-blur p-12">
              <div className="grid md:grid-cols-4 gap-8 text-center">
                {[
                  { value: "5000+", label: "Orders Completed" },
                  { value: "50+", label: "Menu Items" },
                  { value: "10 min", label: "Avg Prep Time" },
                  { value: "4.8 ★", label: "Average Rating" },
                ].map((stat, i) => (
                  <div key={i} className="group">
                    <div className="text-5xl font-bold text-orange-600 mb-3 group-hover:scale-110 transition-transform">
                      {stat.value}
                    </div>
                    <div className="text-muted-foreground font-medium">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden bg-muted dark:bg-orange-950">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <span className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-3 rounded-full text-sm font-bold shadow-lg animate-pulse">
              🚀 Start Ordering Today
            </span>
            <h2 className="text-4xl lg:text-6xl font-bold mt-6 mb-6 leading-tight">
              Ready to Skip the Queue?
            </h2>
            <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
              Join thousands of students enjoying hassle-free campus dining with QuickBite.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link to="/menu">
                <Button size="lg" className="gradient-hero text-white hover:shadow-glow text-lg px-10 py-7">
                  Browse Menu 🍕
                </Button>
              </Link>
              <Link to="/signup">
                <Button size="lg" variant="outline" className="text-lg px-10 py-7 border-2 border-orange-500 text-orange-700 dark:text-orange-300 hover:bg-orange-100 dark:hover:bg-orange-900/20">
                  Sign Up Free
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
