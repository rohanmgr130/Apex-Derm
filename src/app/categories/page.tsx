import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ProductArtwork } from "@/components/ProductCard";
import { categories } from "@/data/categories";

export const metadata: Metadata = {
  title: "Categories",
  description: "Explore sample skincare categories from Apex Derm.",
};

export default function CategoriesPage() {
  return (
    <div className="page-shell">
      <section className="page-intro">
        <span className="eyebrow">A considered place to begin</span>
        <h1>Explore by<br /><em>category.</em></h1>
        <p>Browse skincare categories in the sample catalog. Only categories with verified inventory should appear in a live store.</p>
      </section>
      <section className="category-grid category-page-grid">
        {categories.map((category) => (
          <Link className="category-card" href={`/shop/?category=${encodeURIComponent(category.name)}`} key={category.name}>
            <ProductArtwork tone={category.tone} compact />
            <span className="category-number">{category.mark}</span>
            <span className="category-copy"><small>{category.detail}</small><strong>{category.name}</strong></span>
            <span className="category-arrow"><ArrowUpRight size={18} /></span>
          </Link>
        ))}
      </section>
      <p className="data-note section">Categories are editable sample placeholders and do not represent confirmed Apex Derm inventory.</p>
    </div>
  );
}
