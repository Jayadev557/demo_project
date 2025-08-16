import { Link } from 'react-router-dom';
import { categories } from '@/data/products';
import { Smartphone, Laptop, Shirt, ShoppingBasket, Watch } from 'lucide-react';

const iconMap = {
  Smartphone,
  Laptop,
  Shirt,
  ShoppingBasket,
  Watch
};

export const FeaturedCategories = () => {
  return (
    <section className="container mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold mb-4">Shop by Category</h2>
        <p className="text-muted-foreground">
          Explore our wide range of products across different categories
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {categories.map((category, index) => {
          const IconComponent = iconMap[category.icon as keyof typeof iconMap];
          
          return (
            <Link
              key={category.id}
              to={`/products?category=${category.id}`}
              className="group"
            >
              <div className="text-center space-y-4 p-6 rounded-lg bg-card border border-border hover:shadow-lg transition-all duration-300 hover:-translate-y-1 animate-scale-in"
                   style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="w-16 h-16 mx-auto gradient-primary rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  {IconComponent && <IconComponent className="h-8 w-8 text-white" />}
                </div>
                <div>
                  <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {category.productCount} products
                  </p>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
};