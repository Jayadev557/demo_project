import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ProductCard } from '@/components/product/ProductCard';
import { featuredProducts } from '@/data/products';
import { ArrowRight } from 'lucide-react';

export const FeaturedProducts = () => {
  const displayProducts = featuredProducts.slice(0, 8);

  return (
    <section className="container mx-auto px-4 py-16">
      <div className="flex justify-between items-center mb-12">
        <div>
          <h2 className="text-3xl font-bold mb-4">Featured Deals</h2>
          <p className="text-muted-foreground">
            Don't miss out on these amazing offers
          </p>
        </div>
        <Link to="/deals">
          <Button variant="outline" className="hidden sm:flex">
            View All Deals
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {displayProducts.map((product, index) => (
          <ProductCard
            key={product.id}
            product={product}
            className="animate-scale-in"
            style={{ animationDelay: `${index * 0.1}s` } as React.CSSProperties}
          />
        ))}
      </div>

      <div className="text-center">
        <Link to="/deals">
          <Button className="gradient-primary hover:opacity-90">
            View All Featured Deals
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </Link>
      </div>
    </section>
  );
};