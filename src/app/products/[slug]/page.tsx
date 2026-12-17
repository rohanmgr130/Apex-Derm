import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { ProductArtwork, ProductCard } from "@/components/ProductCard";
import { ProductDetailsActions } from "@/components/ProductDetailsActions";
import { getProduct, products } from "@/data/products";
import { siteConfig } from "@/data/site-config";
import { formatNpr } from "@/lib/utils";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  const description = product
    ? `${product.name} — sample catalog listing from Apex Derm.`
    : "Product not found.";
  return product
    ? {
        title: product.name,
        description,
        ...(siteConfig.canonicalUrl
          ? { alternates: { canonical: new URL(`/products/${product.slug}/`, siteConfig.canonicalUrl).toString() } }
          : {}),
        openGraph: { title: product.name, description, type: "website" },
        twitter: { card: "summary", title: product.name, description },
      }
    : { title: "Product not found" };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const related = products.filter(
    (item) => item.id !== product.id && (item.category === product.category || item.brand === product.brand),
  );
  return (
    <div className="page-shell product-detail-page">
      <Link href="/shop/" className="back-link"><ArrowLeft size={15} /> Back to shop</Link>
      <div className="product-detail-layout">
        <div className="product-detail-visual">
          <ProductArtwork tone={product.images[0]} />
          <span className="sample-stamp">DEMO · SAMPLE DATA</span>
        </div>
        <div className="product-detail-copy">
          <span className="eyebrow">{product.brand} / {product.category}</span>
          <h1>{product.name}</h1>
          <p className="detail-price">{formatNpr(product.price)}</p>
          <p className="detail-description">{product.description}</p>
          <p className="detail-size">Sample size: <strong>{product.size}</strong></p>
          <ProductDetailsActions product={product} />
          <div className="detail-accordions">
            {[
              ["Description", "Product details are sample placeholders. Verified product information will be added before launch."],
              ["Ingredients", "No ingredient information is available for this sample product."],
              ["How to use", "Usage directions will be added only from verified product or manufacturer information."],
              ["Product information", "Brand, size, price, and availability are fictional data for layout development."],
            ].map(([title, copy]) => (
              <details key={title}><summary>{title}<span>+</span></summary><p>{copy}</p></details>
            ))}
          </div>
          <Link href="/contact/" className="detail-inquiry">Have a question? Contact us <ArrowUpRight size={15} /></Link>
        </div>
      </div>
      {related.length > 0 && (
        <section className="section related-section">
          <div className="section-heading"><div><span className="eyebrow">Continue exploring</span><h2>More to <em>discover.</em></h2></div></div>
          <div className="product-grid">{related.slice(0, 4).map((item, index) => <ProductCard key={item.id} product={item} index={index} />)}</div>
        </section>
      )}
    </div>
  );
}
