import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="page-shell not-found-page">
      <span className="not-found-number">404</span>
      <span className="eyebrow">A little off the path</span>
      <h1>This page isn’t <em>here.</em></h1>
      <p>The page may have moved, or it may not be part of the sample storefront.</p>
      <Link href="/" className="button button-primary"><ArrowLeft size={16} /> Back to the homepage</Link>
    </div>
  );
}
