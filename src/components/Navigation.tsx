import { ShoppingBag, Search, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Navigation = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-8">
            <Link to="/" className="flex items-center">
              <h1 className="text-2xl font-display font-semibold text-foreground">Haven</h1>
            </Link>
            <div className="hidden md:flex items-center gap-6">
              <Link to="/shop" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Shop All
              </Link>
              <Link to="/living-room" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Living Room
              </Link>
              <Link to="/bedroom" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Bedroom
              </Link>
              <Link to="/decor" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Decor
              </Link>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
              <Search className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
              <ShoppingBag className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="md:hidden text-muted-foreground hover:text-foreground">
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
