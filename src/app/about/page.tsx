import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "About Apex Derm",
  description: "Learn about the thoughtful shopping experience Apex Derm is building.",
};

export default function AboutPage() {
  return (
    <div className="page-shell editorial-page">
      <section className="page-intro about-intro">
        <span className="eyebrow">Apex Derm / About</span>
        <h1>Thoughtful skincare.<br /><em>Better choices.</em></h1>
        <p>We’re creating a thoughtful place to explore skincare and dermatology-focused products—with clear details and an experience that feels easy to navigate.</p>
        <span className="intro-mark">OUR STORY / 01</span>
      </section>
      <section className="about-feature">
        <div className="about-art"><span className="about-art-word">APEX<br />DERM</span><span className="about-art-index">A CONSIDERED EDIT</span></div>
        <div className="about-copy"><span className="eyebrow">A simple idea</span><h2>Make room for <em>clarity.</em></h2><p>Skincare can be a personal, sometimes complicated space. Apex Derm is being shaped as a calm and considered place to explore product categories, learn about what’s available, and ask questions.</p><p>We’re preparing the store to share accurate product and business information. Until then, sample content is clearly marked and should not be treated as a real product listing or company promise.</p></div>
      </section>
      <section className="values-section about-values">
        <div className="section-heading"><div><span className="eyebrow">What matters to us</span><h2>Thought through, <em>not overdone.</em></h2></div></div>
        <div className="values-grid">
          <div><span>01</span><h3>Clear information</h3><p>Product facts belong in the store only when they’re confirmed and useful.</p></div>
          <div><span>02</span><h3>Made for discovery</h3><p>A simple, welcoming way to browse a considered range of skincare.</p></div>
          <div><span>03</span><h3>Room to grow</h3><p>A flexible storefront, ready to be populated with real inventory and business details.</p></div>
        </div>
      </section>
      <section className="about-cta"><div><span className="eyebrow">Keep exploring</span><h2>Let’s find your <em>starting point.</em></h2></div><Link href="/shop/" className="button button-primary">Explore the sample shop <ArrowRight size={16} /></Link><Link href="/contact/" className="about-contact-link">Get in touch <ArrowUpRight size={15} /></Link></section>
    </div>
  );
}
