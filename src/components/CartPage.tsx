"use client";

import Link from "next/link";
import { ArrowRight, Minus, Plus, Trash2 } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatNpr } from "@/lib/utils";
import { ProductArtwork } from "@/components/ProductCard";
import { siteConfig } from "@/data/site-config";

export function CartPage() {
  const { items, subtotal, setQuantity, removeItem, ready } = useCart();
  if (!ready) return <p className="loading-note">Loading your bag…</p>;
  if (!items.length) {
    return <div className="empty-cart"><span className="eyebrow">Your bag is waiting</span><h2>Nothing in your bag just yet.</h2><p>Explore the sample edit to find a place to begin.</p><Link className="button button-primary" href="/shop/">Explore the shop <ArrowRight size={16} /></Link></div>;
  }
  return (
    <div className="cart-layout">
      <div className="cart-items">
        {items.map(({ product, quantity }) => (
          <article className="cart-line" key={product.id}>
            <Link href={`/products/${product.slug}/`} className="cart-thumb"><ProductArtwork tone={product.images[0]} compact /></Link>
            <div className="cart-line-info"><span className="eyebrow">{product.brand}</span><Link href={`/products/${product.slug}/`} className="cart-product-name">{product.name}</Link><span className="cart-line-price">{formatNpr(product.price)}</span></div>
            <div className="cart-line-actions">
              <div className="quantity-control">
                <button aria-label={`Decrease ${product.name} quantity`} onClick={() => setQuantity(product.id, quantity - 1)}><Minus size={14} /></button>
                <span>{quantity}</span>
                <button aria-label={`Increase ${product.name} quantity`} onClick={() => setQuantity(product.id, quantity + 1)}><Plus size={14} /></button>
              </div>
              <strong>{formatNpr(product.price * quantity)}</strong>
              <button className="remove-item" aria-label={`Remove ${product.name}`} onClick={() => removeItem(product.id)}><Trash2 size={16} /></button>
            </div>
          </article>
        ))}
        <p className="sample-warning"><span>!</span> Cart items are sample catalog products for demonstration only.</p>
      </div>
      <aside className="cart-summary">
        <span className="eyebrow">The numbers</span><h2>Order summary</h2>
        <div className="summary-total"><span>Subtotal</span><strong>{formatNpr(subtotal)}</strong></div>
        <div className="summary-total muted-total"><span>Shipping</span><span>{siteConfig.shippingCharge === null ? "To be confirmed" : formatNpr(siteConfig.shippingCharge)}</span></div>
        <div className="summary-total grand-total"><span>Estimated total</span><strong>{formatNpr(subtotal + (siteConfig.shippingCharge || 0))}</strong></div>
        {siteConfig.shippingCharge === null && <p className="shipping-note">Shipping is not included and will be confirmed by the business.</p>}
        <Link href="/checkout/" className="button button-primary checkout-link">Continue to checkout <ArrowRight size={16} /></Link>
        <Link href="/shop/" className="continue-shopping">Continue exploring</Link>
      </aside>
    </div>
  );
}
