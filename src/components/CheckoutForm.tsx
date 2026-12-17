"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { siteConfig } from "@/data/site-config";
import { formatNpr, whatsappHref } from "@/lib/utils";

export function CheckoutForm() {
  const { items, subtotal, ready } = useCart();
  const [error, setError] = useState("");

  function submitOrder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const form = new FormData(event.currentTarget);
    if (!siteConfig.whatsappNumber) {
      setError("Order contact is not configured yet. Please use the contact page to reach the business.");
      return;
    }
    const lines = items.map(({ product, quantity }) => `• ${product.name} × ${quantity} — ${formatNpr(product.price * quantity)}`);
    const customer = [
      `Name: ${form.get("fullName")}`,
      `Phone: ${form.get("phone")}`,
      `Email: ${form.get("email")}`,
      `Address: ${form.get("province")}, ${form.get("district")}, ${form.get("municipality")}, Ward ${form.get("ward")}, ${form.get("address")}`,
      `Instructions: ${form.get("instructions") || "None"}`,
    ].join("\n");
    const message = `Apex Derm order inquiry (sample catalog)\n\n${lines.join("\n")}\n\nSubtotal: ${formatNpr(subtotal)}\n\n${customer}\n\nPlease confirm availability and delivery details.`;
    const href = whatsappHref(siteConfig.whatsappNumber, message);
    if (!href) {
      setError("The configured WhatsApp number is invalid. Please contact the site administrator.");
      return;
    }
    window.open(href, "_blank", "noopener,noreferrer");
  }

  if (!ready) return <p className="loading-note">Loading your order…</p>;
  if (!items.length) {
    return <div className="empty-cart"><span className="eyebrow">Your bag is waiting</span><h2>Nothing in your bag just yet.</h2><p>Explore the sample edit to find a place to begin.</p><Link className="button button-primary" href="/shop/">Explore the shop <ArrowRight size={16} /></Link></div>;
  }

  return (
    <div className="checkout-layout">
      <form className="checkout-form" onSubmit={submitOrder}>
        <Link href="/cart/" className="back-link"><ArrowLeft size={15} /> Back to bag</Link>
        <div className="form-section-heading"><span>01</span><div><h2>Delivery details</h2><p>Tell us where your sample order inquiry should go.</p></div></div>
        <div className="form-grid">
          <label>Full name<input name="fullName" autoComplete="name" required /></label>
          <label>Phone number<input name="phone" type="tel" autoComplete="tel" required /></label>
          <label className="full-field">Email address<input name="email" type="email" autoComplete="email" required /></label>
          <label>Province<input name="province" required /></label>
          <label>District<input name="district" required /></label>
          <label>Municipality<input name="municipality" required /></label>
          <label>Ward number<input name="ward" required /></label>
          <label className="full-field">Street / address<textarea name="address" rows={2} required /></label>
          <label className="full-field">Delivery instructions <span className="optional">(optional)</span><textarea name="instructions" rows={2} /></label>
        </div>
        <div className="payment-placeholder">
          <span>02</span><div><h2>Payment</h2><p>Payment methods have not been configured. No payment is collected on this website.</p></div>
        </div>
        {error && <p className="form-error" role="alert">{error} <Link href="/contact/">See contact options.</Link></p>}
        <button className="button button-primary submit-order" type="submit">Continue to WhatsApp <ArrowRight size={16} /></button>
        <p className="checkout-disclaimer">Your order is not stored online. Continuing opens WhatsApp with a pre-filled message to the configured business number.</p>
      </form>
      <aside className="order-summary">
        <h2>Your sample order</h2>
        {items.map(({ product, quantity }) => (
          <div className="summary-item" key={product.id}>
            <div className="summary-product"><span className="summary-count">{quantity}</span><div><strong>{product.name}</strong><span>{product.brand}</span></div></div>
            <span>{formatNpr(product.price * quantity)}</span>
          </div>
        ))}
        <div className="summary-total"><span>Subtotal</span><strong>{formatNpr(subtotal)}</strong></div>
        <div className="summary-total muted-total"><span>Shipping</span><span>{siteConfig.shippingCharge === null ? "To be confirmed" : formatNpr(siteConfig.shippingCharge)}</span></div>
        <div className="summary-total grand-total"><span>Estimated total</span><strong>{formatNpr(subtotal + (siteConfig.shippingCharge || 0))}</strong></div>
        {siteConfig.shippingCharge === null && <p className="shipping-note">Shipping is not included. The business will confirm it with you.</p>}
        <span className="sample-warning compact-warning"><span>!</span> Sample product data</span>
      </aside>
    </div>
  );
}
