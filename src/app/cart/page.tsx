import type { Metadata } from "next";
import { CartPage } from "@/components/CartPage";

export const metadata: Metadata = { title: "Your bag" };

export default function CartRoute() {
  return <div className="page-shell"><section className="page-intro short-intro"><span className="eyebrow">Your selection</span><h1>Your <em>bag.</em></h1></section><CartPage /></div>;
}
