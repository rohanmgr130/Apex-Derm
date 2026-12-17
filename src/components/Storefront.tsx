"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Instagram, Menu, Search, ShoppingBag, UserRound, X } from "lucide-react";
import { useState } from "react";
import type { FormEvent } from "react";
import { siteConfig } from "@/data/site-config";
import { useCart } from "@/context/CartContext";

const links = [
  { href: "/", label: "Home" },
  { href: "/shop/", label: "Shop" },
  { href: "/categories/", label: "Categories" },
  { href: "/about/", label: "Our story" },
  { href: "/contact/", label: "Contact" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const pathname = usePathname();
  const router = useRouter();
  const { itemCount } = useCart();

  function search(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    router.push(`/shop/?q=${encodeURIComponent(query)}`);
    setSearchOpen(false);
  }

  return (
    <>
      <div className="announcement">
        <span>{siteConfig.announcement}</span>
        <span className="announcement-note">Apex Derm · Nepal</span>
      </div>
      <header className="site-header">
        <div className="header-inner">
          <button
            className="icon-button mobile-menu-button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <Link className="wordmark" href="/" aria-label="Apex Derm home">
            <span className="brand-symbol">A</span>
            <span>apex<span className="wordmark-light">derm</span></span>
          </Link>
          <nav className="desktop-nav" aria-label="Main navigation">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={pathname === link.href ? "nav-link active" : "nav-link"}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="header-actions">
            <button
              className="icon-button"
              aria-label={searchOpen ? "Close search" : "Open search"}
              aria-expanded={searchOpen}
              onClick={() => setSearchOpen(!searchOpen)}
            >
              {searchOpen ? <X size={19} /> : <Search size={19} />}
            </button>
            <button className="icon-button account-placeholder" type="button" aria-label="Account feature coming soon" title="Account feature coming soon" disabled>
              <UserRound size={18} />
            </button>
            <Link className="icon-button bag-button" href="/cart/" aria-label={`Shopping bag, ${itemCount} items`}>
              <ShoppingBag size={19} />
              <span className="bag-count">{itemCount}</span>
            </Link>
          </div>
        </div>
        {searchOpen && (
          <form className="search-bar" role="search" onSubmit={search}>
            <Search size={18} aria-hidden="true" />
            <input
              autoFocus
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search products or categories"
              aria-label="Search products"
            />
            <button className="text-button" type="submit">Search</button>
          </form>
        )}
        {menuOpen && (
          <nav className="mobile-nav" aria-label="Mobile navigation">
            {links.map((link) => (
              <Link key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
                {link.label}<span>↗</span>
              </Link>
            ))}
          </nav>
        )}
      </header>
    </>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Link className="wordmark footer-wordmark" href="/">
            <span className="brand-symbol">A</span>
            <span>apex<span className="wordmark-light">derm</span></span>
          </Link>
          <p>A considered place to explore skincare and dermatology-focused products.</p>
          <a className="social-link" href={siteConfig.instagramUrl} target="_blank" rel="noreferrer">
            <Instagram size={16} /> Follow along
          </a>
        </div>
        <div className="footer-column">
          <h3>Explore</h3>
          <Link href="/shop/">Shop all</Link>
          <Link href="/categories/">Categories</Link>
          <Link href="/about/">Our story</Link>
        </div>
        <div className="footer-column">
          <h3>Support</h3>
          <Link href="/contact/">Contact us</Link>
          <Link href="/faq/">FAQs</Link>
          <Link href="/shipping-returns/">Shipping &amp; returns</Link>
        </div>
        <div className="footer-column">
          <h3>Information</h3>
          <Link href="/privacy/">Privacy policy</Link>
          <Link href="/terms/">Terms &amp; conditions</Link>
          <p className="footer-placeholder">Contact details to be added</p>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Apex Derm. All rights reserved.</span>
        <span>Thoughtful skincare, considered carefully.</span>
      </div>
    </footer>
  );
}
