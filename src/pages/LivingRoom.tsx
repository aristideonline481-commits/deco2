import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";

const livingRoomProducts = products.filter(p => 
  p.category === "Furniture" || p.category === "Lighting" || p.category === "Textiles"
);

const LivingRoom = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="pt-24 pb-20 px-4 lg:px-8">
        <div className="container mx-auto">
          <div className="mb-12 animate-fade-in">
            <h1 className="text-4xl md:text-5xl font-display font-semibold text-foreground mb-4">
              Living Room
            </h1>
            <p className="text-muted-foreground max-w-2xl">
              Transform your living space with elegant furniture, lighting, and accessories
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {livingRoomProducts.map((product, index) => (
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

export default LivingRoom;
