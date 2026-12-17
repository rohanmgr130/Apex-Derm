export type Product = {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: string;
  productType: string;
  description: string;
  price: number;
  originalPrice?: number;
  images: string[];
  size?: string;
  ingredients?: string[];
  usage?: string;
  skinTypes?: string[];
  availability: "in-stock" | "out-of-stock";
  featured: boolean;
  keywords: string[];
};
