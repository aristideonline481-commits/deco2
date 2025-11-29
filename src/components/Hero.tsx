import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import heroBanner from "@/assets/hero-banner.jpg";

const Hero = () => {
  return (
    <section className="relative h-[70vh] min-h-[500px] flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBanner})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/60 to-transparent" />
      </div>
      
      <div className="container relative z-10 px-4 lg:px-8">
        <div className="max-w-2xl animate-fade-in">
          <h2 className="text-5xl md:text-7xl font-display font-semibold text-foreground mb-6 leading-tight">
            Transform Your Space
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-lg">
            Curated home decor and furniture that brings warmth, elegance, and personality to every corner of your home.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="/shop">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 transition-smooth shadow-elegant hover:shadow-hover">
                Shop Collection
              </Button>
            </Link>
            <Link to="/living-room">
              <Button size="lg" variant="outline" className="border-border hover:bg-muted transition-smooth">
                Explore Styles
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
