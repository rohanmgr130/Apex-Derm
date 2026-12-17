import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Instagram, Sparkles } from "lucide-react";
import { ProductCard, ProductArtwork } from "@/components/ProductCard";
import { products } from "@/data/products";
import { categories } from "@/data/categories";
import { siteConfig } from "@/data/site-config";

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow"><span className="eyebrow-dot" /> A considered skincare edit</span>
          <h1>Your skin,<br /><em>your own</em> kind of care.</h1>
          <p>Explore skincare and dermatology-focused essentials, thoughtfully brought together for the rituals that are yours.</p>
          <div className="hero-actions">
            <Link href="/shop/" className="button button-primary">Explore the edit <ArrowRight size={17} /></Link>
            <Link href="/about/" className="button-link">Meet Apex Derm <ArrowUpRight size={16} /></Link>
          </div>
          <div className="hero-footnote"><span>01 — 04</span><span>Care, considered from the start</span></div>
        </div>
        <div className="hero-visual">
          <div className="hero-photo">
            <div className="hero-sun" />
            <div className="hero-shape shape-back" />
            <div className="hero-shape shape-front" />
            <div className="hero-leaf leaf-one" />
            <div className="hero-leaf leaf-two" />
            <span className="hero-image-note">A softer start<br />to your routine</span>
          </div>
          <span className="hero-side-caption">APEX DERM · NEPAL</span>
          <span className="hero-seal"><Sparkles size={16} /><span>THE<br />CARE<br />EDIT</span></span>
        </div>
        <Link href="#categories" className="scroll-cue" aria-label="Scroll to explore"><ArrowDown size={16} /> Scroll to explore</Link>
      </section>

      <section className="intro-strip">
        <span className="eyebrow">A thoughtful place to begin</span>
        <p>Good skincare is personal.<br /><em>Finding your way should feel simple.</em></p>
        <span className="intro-index">APEX / 2026</span>
      </section>

      <section className="section categories-section" id="categories">
        <div className="section-heading">
          <div><span className="eyebrow">Find your starting point</span><h2>Explore by <em>category</em></h2></div>
          <Link href="/categories/" className="button-link">All categories <ArrowUpRight size={16} /></Link>
        </div>
        <div className="category-grid">
          {categories.map((category) => (
            <Link key={category.name} href={`/shop/?category=${encodeURIComponent(category.name)}`} className="category-card">
              <ProductArtwork tone={category.tone} compact />
              <span className="category-number">{category.mark}</span>
              <span className="category-copy"><small>{category.detail}</small><strong>{category.name}</strong></span>
              <span className="category-arrow"><ArrowUpRight size={18} /></span>
            </Link>
          ))}
        </div>
        <p className="data-note">Category names and artwork shown are sample placeholders; replace with verified catalog data.</p>
      </section>

      <section className="section featured-section">
        <div className="section-heading">
          <div><span className="eyebrow">The sample collection</span><h2>Featured <em>for now</em></h2></div>
          <Link href="/shop/" className="button-link">Shop all products <ArrowUpRight size={16} /></Link>
        </div>
        <div className="product-grid">
          {products.slice(0, 4).map((product, index) => <ProductCard key={product.id} product={product} index={index} />)}
        </div>
        <p className="sample-warning"><span>!</span> All products, brands, prices, and availability on this demo site are fictional sample data.</p>
      </section>

      <section className="story-section">
        <div className="story-art">
          <div className="story-art-inner"><span className="story-number">A / 01</span><div className="story-still-life"><ProductArtwork tone="mist" compact /></div><span className="story-caption">A softer kind of<br />daily ritual.</span></div>
        </div>
        <div className="story-copy">
          <span className="eyebrow">A little about us</span>
          <h2>Skincare shopping,<br /><em>made more thoughtful.</em></h2>
          <p>Apex Derm is a place to discover skincare and dermatology-focused products with clarity and care. We’re building a considered shopping experience that makes it easier to explore what may fit into your everyday routine.</p>
          <Link href="/about/" className="button button-outline">Discover Apex Derm <ArrowRight size={16} /></Link>
          <span className="story-aside">NO SHORTCUTS. JUST A BETTER PLACE TO START.</span>
        </div>
      </section>

      <section className="values-section">
        <div className="section-heading">
          <div><span className="eyebrow">Our point of view</span><h2>Care, without <em>the noise.</em></h2></div>
          <p className="section-side-copy">The details matter. So does knowing what’s confirmed—and what still needs to be.</p>
        </div>
        <div className="values-grid">
          <div><span>01</span><h3>Thoughtful discovery</h3><p>A clear, considered way to browse skincare categories and products.</p></div>
          <div><span>02</span><h3>Details with care</h3><p>Product information should be accurate, useful, and verified before it goes live.</p></div>
          <div><span>03</span><h3>Here to help</h3><p>Questions are welcome. Reach out through the contact details configured by the team.</p></div>
        </div>
      </section>

      <section className="journal-section">
        <div className="journal-top">
          <div><span className="eyebrow">A little knowledge goes a long way</span><h2>Understand your <em>skincare.</em></h2></div>
          <p>Gentle introductions to skincare topics, for curiosity—not diagnosis or personal treatment advice.</p>
        </div>
        <div className="journal-grid">
          {[
            ["01", "Getting to know your skin", "A simple introduction to common skin-type terms and why they can vary."],
            ["02", "Building a simple routine", "A gentle overview of how people think about everyday skincare routines."],
            ["03", "A note on sunscreen", "A general introduction to sun protection and reading product labels."],
          ].map(([number, title, copy]) => (
            <details className="journal-card journal-detail" key={number}>
              <summary><span className="journal-number">{number} / LEARN</span><span className="journal-plus">+</span></summary>
              <h3>{title}</h3><p>{copy}</p>
              <div className="journal-expanded"><p>Skin and product needs are personal. Use manufacturer information for product specifics and consult a qualified professional for individual medical advice.</p></div>
            </details>
          ))}
        </div>
        <p className="data-note">Educational content is being prepared; nothing here is medical advice.</p>
      </section>

      <section className="instagram-section">
        <div className="instagram-mark"><Instagram size={21} /></div>
        <span className="eyebrow">A little more Apex Derm</span>
        <h2>Find us in your <em>feed.</em></h2>
        <p>Follow for product updates, skincare inspiration, and more.</p>
        <a className="button button-outline" href={siteConfig.instagramUrl} target="_blank" rel="noreferrer">Follow {siteConfig.instagramHandle} <ArrowUpRight size={16} /></a>
        <span className="instagram-disclaimer">Instagram gallery will appear here when approved brand imagery is available.</span>
      </section>

      <section className="newsletter-section">
        <div><span className="eyebrow">Notes from Apex Derm</span><h2>Stay in the <em>know.</em></h2><p>Updates on new arrivals, skincare information, and what we’re working on.</p></div>
        <div className="newsletter-placeholder"><p>Newsletter sign-up will be available once an email service is configured.</p><span>NO EMAILS ARE COLLECTED ON THIS DEMO SITE</span></div>
      </section>
    </>
  );
}
