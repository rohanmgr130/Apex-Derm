import type { Metadata } from "next";

export const metadata: Metadata = { title: "Privacy policy" };

export default function PrivacyPage() {
  return (
    <div className="page-shell legal-page">
      <section className="page-intro"><span className="eyebrow">Apex Derm / Information</span><h1>Privacy <em>policy.</em></h1><p>Draft placeholder — this page must be reviewed and completed before launch.</p></section>
      <article className="legal-copy">
        <p>This static demo does not connect to an order database, payment processor, newsletter provider, or contact-form service. Cart contents are stored locally in your browser when storage is available.</p>
        <h2>Information submitted through forms</h2><p>Contact form submission is disabled until an endpoint is configured. Checkout does not store orders; it can only open a pre-filled message to a configured WhatsApp number.</p>
        <h2>Before launch</h2><p>Replace this draft with a privacy notice that accurately describes the data collected, the services used, retention periods, and how customers can exercise their rights. Obtain appropriate legal review.</p>
      </article>
    </div>
  );
}
