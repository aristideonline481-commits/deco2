import productVase from "@/assets/product-vase.jpg";
import productLamp from "@/assets/product-lamp.jpg";
import productBlanket from "@/assets/product-blanket.jpg";
import productTable from "@/assets/product-table.jpg";
import productPlates from "@/assets/product-plates.jpg";
import productCushion from "@/assets/product-cushion.jpg";

export interface Product {
  id: string;
  image: string;
  title: string;
  price: string;
  category: string;
  description: string;
  details: string[];
  sizes?: string[];
  colors?: { name: string; value: string }[];
  inStock: boolean;
}

export const products: Product[] = [
  {
    id: "sage-ceramic-vase",
    image: productVase,
    title: "Sage Ceramic Vase",
    price: "89.00",
    category: "Decor",
    description: "A beautiful handcrafted ceramic vase in a soothing sage green. Perfect for displaying dried flowers or as a standalone decorative piece. The organic shape and matte finish add a touch of modern elegance to any space.",
    details: [
      "Handmade ceramic construction",
      "Matte sage green glaze",
      "Watertight for fresh or dried flowers",
      "Dimensions: 8\" H x 5\" W",
      "Wipe clean with damp cloth"
    ],
    colors: [
      { name: "Sage", value: "hsl(80, 30%, 65%)" },
      { name: "Terracotta", value: "hsl(12, 76%, 61%)" },
      { name: "Cream", value: "hsl(32, 30%, 92%)" }
    ],
    inStock: true
  },
  {
    id: "terracotta-table-lamp",
    image: productLamp,
    title: "Terracotta Table Lamp",
    price: "149.00",
    category: "Lighting",
    description: "Elegant table lamp featuring a warm terracotta ceramic base with a soft linen shade. Creates ambient lighting perfect for reading nooks or bedside tables. The timeless design complements both modern and traditional interiors.",
    details: [
      "Ceramic terracotta base",
      "Natural linen shade",
      "E26 bulb base (bulb not included)",
      "6ft fabric-covered cord",
      "Dimensions: 16\" H x 8\" W",
      "UL listed"
    ],
    inStock: true
  },
  {
    id: "woven-throw-blanket",
    image: productBlanket,
    title: "Woven Throw Blanket",
    price: "79.00",
    category: "Textiles",
    description: "Luxuriously soft throw blanket in natural cotton with terracotta stripes. Hand-woven with decorative fringe details. Perfect for draping over sofas or adding an extra layer of warmth to your bed.",
    details: [
      "100% organic cotton",
      "Hand-woven construction",
      "Decorative fringe trim",
      "Dimensions: 50\" x 60\"",
      "Machine washable",
      "Gets softer with each wash"
    ],
    colors: [
      { name: "Cream/Terracotta", value: "hsl(12, 76%, 61%)" },
      { name: "Sage/Natural", value: "hsl(80, 30%, 65%)" },
      { name: "Natural/Charcoal", value: "hsl(0, 0%, 20%)" }
    ],
    inStock: true
  },
  {
    id: "oak-side-table",
    image: productTable,
    title: "Oak Side Table",
    price: "299.00",
    category: "Furniture",
    description: "Modern sculptural side table crafted from solid oak with organic curved lines. Features an open storage compartment perfect for books or magazines. The natural wood grain and smooth finish showcase exceptional craftsmanship.",
    details: [
      "Solid oak construction",
      "Natural oil finish",
      "Open storage compartment",
      "Dimensions: 20\" H x 18\" Diameter",
      "Supports up to 50 lbs",
      "Assembly required (minimal)"
    ],
    colors: [
      { name: "Natural Oak", value: "hsl(32, 30%, 75%)" },
      { name: "Walnut", value: "hsl(25, 25%, 35%)" }
    ],
    inStock: true
  },
  {
    id: "ceramic-plate-set",
    image: productPlates,
    title: "Ceramic Plate Set",
    price: "129.00",
    category: "Tableware",
    description: "Artisanal ceramic plate set featuring hand-painted patterns in sage and terracotta tones. Each piece is unique with slight variations that add character. Perfect for everyday dining or special occasions.",
    details: [
      "Set of 4 dinner plates",
      "Hand-painted ceramic",
      "Food-safe glazes",
      "Microwave and dishwasher safe",
      "Dimensions: 10.5\" diameter each",
      "Stoneware construction"
    ],
    sizes: ["Dinner (10.5\")", "Salad (8\")", "Dessert (6\")"],
    inStock: true
  },
  {
    id: "velvet-cushion",
    image: productCushion,
    title: "Velvet Cushion",
    price: "59.00",
    category: "Textiles",
    description: "Plush velvet cushion in sage green with a luxurious sheen. The premium down-alternative filling provides exceptional comfort while maintaining its shape. Hidden zipper closure for easy care.",
    details: [
      "Premium velvet fabric",
      "Down-alternative filling",
      "Hidden zipper closure",
      "Dimensions: 18\" x 18\"",
      "Spot clean or dry clean only",
      "Cover is removable"
    ],
    sizes: ["18\" x 18\"", "20\" x 20\"", "22\" x 22\""],
    colors: [
      { name: "Sage", value: "hsl(80, 30%, 65%)" },
      { name: "Terracotta", value: "hsl(12, 76%, 61%)" },
      { name: "Cream", value: "hsl(32, 30%, 92%)" },
      { name: "Charcoal", value: "hsl(0, 0%, 20%)" }
    ],
    inStock: true
  }
];

export const getProductById = (id: string): Product | undefined => {
  return products.find(product => product.id === id);
};
