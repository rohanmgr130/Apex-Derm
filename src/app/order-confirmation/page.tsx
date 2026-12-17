import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CircleCheck } from "lucide-react";

export const metadata: Metadata = { title: "Order inquiry" };

export default function OrderConfirmationPage() {
  return (
    <div className="page-shell confirmation-page">
      <div className="confirmation-mark"><CircleCheck size={30} /></div>
      <span className="eyebrow">Apex Derm / Order inquiry</span>
      <h1>Check your <em>message.</em></h1>
      <p>This page does not confirm an order. An order inquiry is only sent if you complete the configured contact-channel steps and the business confirms it.</p>
      <Link href="/shop/" className="button button-primary">Continue exploring <ArrowRight size={16} /></Link>
    </div>
  );
}
