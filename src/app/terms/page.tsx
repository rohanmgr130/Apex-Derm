import type { Metadata } from "next";

export const metadata: Metadata = { title: "Terms and conditions" };

export default function TermsPage() {
  return (
    <div className="page-shell legal-page">
      <section className="page-intro"><span className="eyebrow">Apex Derm / Information</span><h1>Terms &amp; <em>conditions.</em></h1><p>Draft placeholder — complete and review this page before accepting orders.</p></section>
      <article className="legal-copy">
        <p>This website is a static storefront demonstration. Products, prices, brands, availability, and other catalog information are fictional sample data and are not an offer for sale.</p>
        <h2>Orders and payments</h2><p>No online order is stored and no payment is processed by this demo. A future order process must clearly state when an order is accepted and which payment methods are supported.</p>
        <h2>Before launch</h2><p>Replace this draft with accurate terms covering product listings, pricing, orders, payment, cancellations, liability, and applicable law. Obtain appropriate legal review.</p>
      </article>
    </div>
  );
}
