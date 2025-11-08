import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Clock, ShoppingBag, Zap, Star } from 'lucide-react';
import heroImage from '@/assets/hero-image.jpg';

const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 gradient-hero opacity-10" />
        <div className="container mx-auto px-4 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-fade-in">
              <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                Skip the Line,{' '}
                <span className="bg-gradient-hero bg-clip-text text-transparent">
                  PreOrder Your Food!
                </span>
              </h1>
              <p className="text-lg text-muted-foreground">
                Save time and avoid crowding with QuickBite. Order your favorite canteen meals from anywhere on campus, 
                skip the queue, and pick up when it's ready. Fast, easy, and made for students like you.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/menu">
                  <Button size="lg" className="gradient-hero text-white hover:shadow-glow transition-all">
                    Order Now
                  </Button>
                </Link>
                <Link to="/about">
                  <Button size="lg" variant="outline">
                    Learn More
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative animate-float">
              <div className="absolute inset-0 bg-gradient-hero rounded-3xl opacity-20 blur-3xl" />
              <img
                src={heroImage}
                alt="Students ordering food"
                className="relative rounded-3xl shadow-lg w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Why Choose QuickBite?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Designed specifically for college students to make campus dining effortless
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-6 hover-lift bg-gradient-card">
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <Clock className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Save Time</h3>
              <p className="text-muted-foreground">
                Order between classes and pick up your food when it's ready. No more waiting in long lines during lunch rush.
              </p>
            </Card>
            <Card className="p-6 hover-lift bg-gradient-card">
              <div className="h-12 w-12 rounded-lg bg-secondary/10 flex items-center justify-center mb-4">
                <ShoppingBag className="h-6 w-6 text-secondary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Easy Ordering</h3>
              <p className="text-muted-foreground">
                Browse the full menu, customize your order, and pay online with just a few taps on your phone.
              </p>
            </Card>
            <Card className="p-6 hover-lift bg-gradient-card">
              <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                <Zap className="h-6 w-6 text-accent" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Quick Pickup</h3>
              <p className="text-muted-foreground">
                Get notified when your order is ready. Just show your order ID and collect your fresh, hot meal.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold bg-gradient-hero bg-clip-text text-transparent mb-2">
                5000+
              </div>
              <div className="text-muted-foreground">Orders Completed</div>
            </div>
            <div>
              <div className="text-4xl font-bold bg-gradient-hero bg-clip-text text-transparent mb-2">
                50+
              </div>
              <div className="text-muted-foreground">Menu Items</div>
            </div>
            <div>
              <div className="text-4xl font-bold bg-gradient-hero bg-clip-text text-transparent mb-2">
                10 min
              </div>
              <div className="text-muted-foreground">Avg Prep Time</div>
            </div>
            <div>
              <div className="flex items-center justify-center gap-1 mb-2">
                <span className="text-4xl font-bold bg-gradient-hero bg-clip-text text-transparent">
                  4.8
                </span>
                <Star className="h-6 w-6 text-secondary fill-secondary" />
              </div>
              <div className="text-muted-foreground">Average Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Skip the Queue?</h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join thousands of students who are already saving time with QuickBite
          </p>
          <Link to="/menu">
            <Button size="lg" className="gradient-hero text-white hover:shadow-glow transition-all">
              Browse Menu
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
