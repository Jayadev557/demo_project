import { Button } from '@/components/ui/button';
import { ShoppingBag, Truck, Shield, Headphones } from 'lucide-react';
import { Link } from 'react-router-dom';

export const HeroSection = () => {
  return (
    <section className="relative">
      {/* Main Hero */}
      <div className="relative gradient-hero text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative container mx-auto px-4 py-20">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in">
              Shop Smart,<br />
              <span className="text-secondary">Save More</span>
            </h1>
            <p className="text-lg md:text-xl mb-8 text-white/90 animate-fade-in">
              Discover amazing deals on electronics, fashion, groceries, and more. 
              Your one-stop destination for everything you need.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 animate-fade-in">
              <Link to="/products">
                <Button size="lg" className="gradient-secondary hover:opacity-90 text-secondary-foreground font-semibold">
                  <ShoppingBag className="mr-2 h-5 w-5" />
                  Shop Now
                </Button>
              </Link>
              <Link to="/deals">
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-white/30 text-white hover:bg-white/10 backdrop-blur-sm"
                >
                  View Deals
                </Button>
              </Link>
            </div>
          </div>
        </div>
        
        {/* Decorative Elements */}
        <div className="absolute top-20 right-10 w-32 h-32 bg-white/10 rounded-full blur-xl animate-pulse-slow"></div>
        <div className="absolute bottom-20 right-20 w-20 h-20 bg-secondary/20 rounded-full blur-lg animate-bounce-subtle"></div>
      </div>

      {/* Features */}
      <div className="container mx-auto px-4 -mt-10 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-card rounded-lg p-6 shadow-lg border border-border animate-slide-up">
            <div className="w-12 h-12 gradient-primary rounded-lg flex items-center justify-center mb-4">
              <Truck className="h-6 w-6 text-white" />
            </div>
            <h3 className="font-semibold mb-2">Free Shipping</h3>
            <p className="text-sm text-muted-foreground">On orders above ₹499</p>
          </div>
          
          <div className="bg-card rounded-lg p-6 shadow-lg border border-border animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <div className="w-12 h-12 gradient-secondary rounded-lg flex items-center justify-center mb-4">
              <Shield className="h-6 w-6 text-white" />
            </div>
            <h3 className="font-semibold mb-2">Secure Payment</h3>
            <p className="text-sm text-muted-foreground">100% secure transactions</p>
          </div>
          
          <div className="bg-card rounded-lg p-6 shadow-lg border border-border animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <div className="w-12 h-12 gradient-primary rounded-lg flex items-center justify-center mb-4">
              <Headphones className="h-6 w-6 text-white" />
            </div>
            <h3 className="font-semibold mb-2">24/7 Support</h3>
            <p className="text-sm text-muted-foreground">Round the clock assistance</p>
          </div>
          
          <div className="bg-card rounded-lg p-6 shadow-lg border border-border animate-slide-up" style={{ animationDelay: '0.3s' }}>
            <div className="w-12 h-12 gradient-secondary rounded-lg flex items-center justify-center mb-4">
              <ShoppingBag className="h-6 w-6 text-white" />
            </div>
            <h3 className="font-semibold mb-2">Easy Returns</h3>
            <p className="text-sm text-muted-foreground">7-day return policy</p>
          </div>
        </div>
      </div>
    </section>
  );
};