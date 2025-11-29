import { Link } from "react-router-dom";

const categories = [
  { name: "Living Room", count: "127 items", link: "/living-room" },
  { name: "Bedroom", count: "89 items", link: "/bedroom" },
  { name: "Decor", count: "156 items", link: "/decor" },
  { name: "Shop All", count: "500+ items", link: "/shop" },
];

const Categories = () => {
  return (
    <section className="py-16 px-4 lg:px-8 bg-muted/30">
      <div className="container mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map((category, index) => (
            <Link
              key={category.name}
              to={category.link}
              className="group p-6 bg-card border border-border rounded-lg hover:shadow-elegant transition-smooth text-center animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <h3 className="font-display text-xl text-foreground group-hover:text-primary transition-colors mb-2">
                {category.name}
              </h3>
              <p className="text-sm text-muted-foreground">{category.count}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
