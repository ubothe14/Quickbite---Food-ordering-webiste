import { Card } from '@/components/ui/card';
import { Clock, Mail, Phone } from 'lucide-react';

const About = () => {
  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-4xl font-bold mb-8 text-center">About QuickBite</h1>

        <Card className="p-8 mb-8">
          <h2 className="text-2xl font-semibold mb-4">Our Mission</h2>
          <p className="text-muted-foreground mb-4">
            QuickBite was created by students, for students. We understand the challenges of campus life – 
            tight schedules, long queues, and limited break times. Our platform bridges the gap between 
            students and the college canteen, making meal ordering seamless and efficient.
          </p>
          <p className="text-muted-foreground">
            With QuickBite, you can browse the full menu, place orders between classes, and pick up your 
            food without waiting. We're committed to saving your time and enhancing your campus dining experience.
          </p>
        </Card>

        <Card className="p-8 mb-8">
          <h2 className="text-2xl font-semibold mb-4">Canteen Information</h2>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <Clock className="h-5 w-5 text-primary mt-1" />
              <div>
                <h3 className="font-medium mb-1">Operating Hours</h3>
                <p className="text-muted-foreground">Monday - Friday: 8:00 AM - 6:00 PM</p>
                <p className="text-muted-foreground">Saturday: 8:00 AM - 2:00 PM</p>
                <p className="text-muted-foreground">Sunday: Closed</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="h-5 w-5 text-primary mt-1" />
              <div>
                <h3 className="font-medium mb-1">Contact Number</h3>
                <p className="text-muted-foreground">+91 1234567890</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Mail className="h-5 w-5 text-primary mt-1" />
              <div>
                <h3 className="font-medium mb-1">Email</h3>
                <p className="text-muted-foreground">canteen@college.edu</p>
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-8">
          <h2 className="text-2xl font-semibold mb-4">How It Works</h2>
          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                1
              </div>
              <div>
                <h3 className="font-medium mb-1">Browse Menu</h3>
                <p className="text-muted-foreground">
                  Explore our diverse menu with detailed descriptions, prices, and preparation times.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                2
              </div>
              <div>
                <h3 className="font-medium mb-1">Place Order</h3>
                <p className="text-muted-foreground">
                  Add items to your cart and select your preferred pickup time.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                3
              </div>
              <div>
                <h3 className="font-medium mb-1">Pay Online</h3>
                <p className="text-muted-foreground">
                  Complete your payment securely through our integrated payment gateway.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                4
              </div>
              <div>
                <h3 className="font-medium mb-1">Pick Up</h3>
                <p className="text-muted-foreground">
                  Get notified when your order is ready and collect it from the counter.
                </p>
              </div>
            </div>
          </div>
        </Card>

        <div className="text-center mt-8 text-sm text-muted-foreground">
          <p>© 2025 QuickBite - Developed by Students of [College Name]</p>
        </div>
      </div>
    </div>
  );
};

export default About;
