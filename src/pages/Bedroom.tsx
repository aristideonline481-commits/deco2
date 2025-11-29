import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";

const bedroomProducts = products.filter(p => 
  p.category === "Textiles" || p.category === "Lighting"
);

const Bedroom = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="pt-24 pb-20 px-4 lg:px-8">
        <div className="container mx-auto">
          <div className="mb-12 animate-fade-in">
            <h1 className="text-4xl md:text-5xl font-display font-semibold text-foreground mb-4">
              Bedroom
            </h1>
            <p className="text-muted-foreground max-w-2xl">
              Create a serene sanctuary with cozy textiles, soft lighting, and elegant accents
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {bedroomProducts.map((product, index) => (
              <div 
                key={product.id} 
                className="animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <ProductCard {...product} />
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Bedroom;
