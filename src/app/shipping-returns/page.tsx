import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Shipping and returns" };

export default function ShippingReturnsPage() {
  return (
    <div className="page-shell legal-page">
      <section className="page-intro"><span className="eyebrow">Apex Derm / Customer care</span><h1>Shipping &amp; <em>returns.</em></h1><p>Shipping and returns information will be published when the business policy is confirmed.</p></section>
      <article className="legal-copy">
        <p>Delivery areas, shipping charges, delivery timelines, return eligibility, and refund terms have not yet been provided. No delivery or refund promise is made by this demonstration website.</p>
        <h2>Questions?</h2><p>For accurate information, please contact the business after verified contact details are available.</p><Link href="/contact/" className="button button-outline">Contact Apex Derm <span>↗</span></Link>
      </article>
    </div>
  );
}
