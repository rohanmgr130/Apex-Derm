import type { Metadata } from "next";
import { ShopCatalog } from "@/components/ShopCatalog";

export const metadata: Metadata = {
  title: "Shop",
  description: "Explore the Apex Derm sample skincare catalog.",
};

export default function ShopPage() {
  return (
    <div className="page-shell">
      <section className="page-intro shop-intro">
        <span className="eyebrow">The Apex Derm edit</span>
        <h1>Find your next<br /><em>everyday essential.</em></h1>
        <p>Browse a small sample catalog. Product details shown here are placeholders, not actual Apex Derm inventory.</p>
        <span className="intro-mark">SHOP / 01</span>
      </section>
      <ShopCatalog />
    </div>
  );
}
