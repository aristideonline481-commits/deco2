import { ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "react-router-dom";

interface ProductCardProps {
  id: string;
  image: string;
  title: string;
  price: string;
  category: string;
}

const ProductCard = ({ id, image, title, price, category }: ProductCardProps) => {
  return (
    <Card className="group overflow-hidden border-border bg-card hover:shadow-hover transition-smooth">
      <Link to={`/product/${id}`} className="block">
        <div className="relative aspect-square overflow-hidden bg-muted">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-smooth"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 to-transparent opacity-0 group-hover:opacity-100 transition-smooth" />
          <Button
            size="icon"
            className="absolute bottom-4 right-4 bg-background text-foreground hover:bg-primary hover:text-primary-foreground opacity-0 group-hover:opacity-100 transition-smooth shadow-elegant"
            onClick={(e) => {
              e.preventDefault();
              // Add to cart functionality would go here
            }}
          >
            <ShoppingBag className="h-4 w-4" />
          </Button>
        </div>
        <div className="p-4">
          <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">{category}</p>
          <h3 className="font-display text-lg text-foreground mb-2">{title}</h3>
          <p className="text-primary font-semibold">${price}</p>
        </div>
      </Link>
    </Card>
  );
};

export default ProductCard;
