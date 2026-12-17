import type { Metadata } from "next";
import { Instagram, Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { siteConfig } from "@/data/site-config";

export const metadata: Metadata = { title: "Contact", description: "Contact Apex Derm with a question." };

export default function ContactPage() {
  return (
    <div className="page-shell contact-page">
      <section className="page-intro">
        <span className="eyebrow">We’re listening</span>
        <h1>Let’s <em>talk.</em></h1>
        <p>Have a question about the store or a product? We’d love to hear from you. Contact methods will be updated when confirmed.</p>
      </section>
      <div className="contact-layout">
        <div className="contact-details">
          <span className="eyebrow">Contact details</span>
          <h2>Here when<br /><em>you need us.</em></h2>
          <p>Business contact information is being configured. Please check back soon.</p>
          <div className="contact-detail-list">
            <div><Mail size={17} /><span>{siteConfig.contactEmail || "Email address to be added"}</span></div>
            <div><Phone size={17} /><span>{siteConfig.contactPhone || "Phone number to be added"}</span></div>
            <div><MapPin size={17} /><span>{siteConfig.address || "Business location to be added"}</span></div>
            <div><Instagram size={17} /><a href={siteConfig.instagramUrl} target="_blank" rel="noreferrer">{siteConfig.instagramHandle}</a></div>
          </div>
          <p className="business-hours">{siteConfig.businessHours || "Business hours to be confirmed."}</p>
        </div>
        <div className="contact-form-wrap"><span className="eyebrow">Send a note</span><ContactForm /></div>
      </div>
    </div>
  );
}
