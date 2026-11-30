export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  color: string;
  symbol: string;
  badge: string;
};

export const products: Product[] = [
  {
    id: "alder-lounge-chair",
    name: "Alder lounge chair",
    category: "Furniture",
    price: 489,
    description:
      "A quiet place to land. Solid ash wood and a relaxed, woven seat make this an everyday favorite.",
    color: "#e7d8c5",
    symbol: "🪑",
    badge: "Bestseller",
  },
  {
    id: "daybreak-kettle",
    name: "Daybreak kettle",
    category: "Kitchen",
    price: 78,
    description:
      "A considered morning ritual, in matte ceramic with a comfortable oak handle.",
    color: "#efc9a9",
    symbol: "🫖",
    badge: "Made for mornings",
  },
  {
    id: "pebble-table-lamp",
    name: "Pebble table lamp",
    category: "Lighting",
    price: 124,
    description:
      "Soft, warm light and a sculptural silhouette bring a little calm to your nightstand.",
    color: "#e4d8ad",
    symbol: "💡",
    badge: "New arrival",
  },
  {
    id: "field-notes-set",
    name: "Field notes set",
    category: "Stationery",
    price: 24,
    description:
      "Three sturdy, pocket-sized notebooks for lists, sketches, and everything in between.",
    color: "#c5d1b8",
    symbol: "📓",
    badge: "Set of three",
  },
  {
    id: "coastline-throw",
    name: "Coastline throw",
    category: "Textiles",
    price: 96,
    description:
      "A generous, breathable cotton throw with a subtle woven stripe and an easy drape.",
    color: "#b9d0d0",
    symbol: "🧶",
    badge: "Woven by hand",
  },
  {
    id: "arc-desk-clock",
    name: "Arc desk clock",
    category: "Objects",
    price: 58,
    description:
      "A small reminder to slow down, with a quiet sweep movement and a solid walnut base.",
    color: "#d8c4ce",
    symbol: "⏰",
    badge: "Thoughtful detail",
  },
  {
    id: "studio-headphones",
    name: "Studio headphones",
    category: "Technology",
    price: 169,
    description:
      "Comfortable, clear-sounding headphones designed for long listening sessions.",
    color: "#c8cad8",
    symbol: "🎧",
    badge: "Staff pick",
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}
