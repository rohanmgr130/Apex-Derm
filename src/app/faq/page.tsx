import type { Metadata } from "next";
import { ChevronDown } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = { title: "Frequently asked questions" };

const faqs = [
  ["How can I place an order?", "The storefront is currently a demonstration. Order submission will be enabled once the business contact channel is configured."],
  ["How can I contact Apex Derm?", "Use the contact page to find the configured contact options. Business email and phone details are placeholders until verified."],
  ["What payment methods are available?", "No payment methods are currently enabled. This website does not collect or process payments."],
  ["Do you deliver across Nepal?", "Delivery coverage and charges have not been confirmed. Please check back for verified shipping information."],
  ["How can I track my order?", "Order tracking is not available in this static storefront. A connected order-management service would be needed."],
  ["Can I ask questions about a product?", "Yes. Use the contact page once the business contact channel is configured. Product details in this demo are placeholders."],
  ["What is your return policy?", "Return and refund terms have not been provided. Please do not rely on this demo as a statement of company policy."],
];

export default function FAQPage() {
  return (
    <div className="page-shell faq-page">
      <section className="page-intro"><span className="eyebrow">A few helpful notes</span><h1>Questions, <em>answered.</em></h1><p>These draft answers avoid making promises until the business policies are confirmed.</p></section>
      <div className="faq-layout">
        <div className="faq-list">
          {faqs.map(([question, answer], index) => (
            <details className="faq-item" key={question} open={index === 0}>
              <summary><span className="faq-index">0{index + 1}</span><strong>{question}</strong><ChevronDown size={18} /></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
        <aside className="faq-aside"><span className="eyebrow">Still curious?</span><h2>We’re happy to <em>help.</em></h2><p>Reach out if you have a question about the storefront or product information.</p><Link className="button button-outline" href="/contact/">Contact us <span>↗</span></Link></aside>
      </div>
    </div>
  );
}
