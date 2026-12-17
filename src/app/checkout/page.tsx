import type { Metadata } from "next";
import { CheckoutForm } from "@/components/CheckoutForm";

export const metadata: Metadata = { title: "Checkout" };

export default function CheckoutPage() {
  return <div className="page-shell checkout-page"><section className="page-intro short-intro"><span className="eyebrow">Almost there</span><h1>Checkout, <em>considered.</em></h1><p>This demo does not store orders or process payments.</p></section><CheckoutForm /></div>;
}
