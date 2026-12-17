"use client";

import { useState } from "react";
import { Minus, Plus, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import type { Product } from "@/types/product";

export function ProductDetailsActions({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const { addItem } = useCart();
  return (
    <div className="detail-purchase">
      <span className={`availability ${product.availability}`}>{product.availability === "in-stock" ? "Sample availability: in stock" : "Sample availability: out of stock"}</span>
      <div className="purchase-row">
        <div className="quantity-control">
          <button aria-label="Decrease quantity" onClick={() => setQuantity((value) => Math.max(1, value - 1))}><Minus size={15} /></button>
          <span aria-live="polite">{quantity}</span>
          <button aria-label="Increase quantity" onClick={() => setQuantity((value) => value + 1)}><Plus size={15} /></button>
        </div>
        <button
          className="button button-primary add-detail-button"
          disabled={product.availability !== "in-stock"}
          onClick={() => {
            addItem(product, quantity);
            setAdded(true);
            window.setTimeout(() => setAdded(false), 1800);
          }}
        >
          <ShoppingBag size={17} /> {added ? "Added to bag" : "Add to bag"}
        </button>
      </div>
      <p className="delivery-placeholder">Delivery information will be added when business terms are confirmed.</p>
    </div>
  );
}
