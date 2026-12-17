"use client";

import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { formatNpr } from "@/lib/utils";
import type { Product } from "@/types/product";

export function ProductArtwork({ tone, compact = false }: { tone: string; compact?: boolean }) {
  return (
    <div className={`product-artwork tone-${tone}${compact ? " artwork-compact" : ""}`} aria-hidden="true">
      <span className="artwork-orbit" />
      <span className="artwork-plinth" />
      <span className="artwork-vessel">
        <span className="vessel-cap" />
        <span className="vessel-label"><i>APEX</i><b>sample</b></span>
      </span>
      <span className="artwork-numeral">A.</span>
    </div>
  );
}

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);
  const tone = product.images[0] || "mist";

  function addToBag() {
    addItem(product);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1600);
  }

  return (
    <article className="product-card" style={{ animationDelay: `${index * 70}ms` }}>
      <Link href={`/products/${product.slug}/`} className="product-image-link" aria-label={`View ${product.name}`}>
        <ProductArtwork tone={tone} />
        <span className="sample-stamp">DEMO · SAMPLE DATA</span>
        <span className="product-view"><ArrowUpRight size={17} /></span>
      </Link>
      <div className="product-card-copy">
        <div className="product-card-meta"><span>{product.brand}</span><span>{product.category}</span></div>
        <Link href={`/products/${product.slug}/`} className="product-name">{product.name}</Link>
        <div className="product-card-bottom">
          <span className="product-price">{formatNpr(product.price)}</span>
          <button
            className={`quick-add${added ? " added" : ""}`}
            onClick={addToBag}
            disabled={product.availability !== "in-stock"}
            aria-label={added ? "Added to bag" : `Add ${product.name} to bag`}
          >
            {added ? "Added" : product.availability === "in-stock" ? <><Plus size={15} /> Add</> : "Sold out"}
          </button>
        </div>
      </div>
    </article>
  );
}
