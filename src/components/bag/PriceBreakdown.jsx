import React from "react";
import { Sparkles } from "lucide-react";

const money = (n) => "₹" + Math.round(n).toLocaleString("en-IN");

export default function PriceBreakdown({ subtotal, mrp, couponDiscount, compact=false }) {
  const delivery = subtotal > 999 ? 0 : 49;
  return <div className={`price-breakdown ${compact ? "compact" : ""}`}>
    <div><span>Total MRP</span><b>{money(mrp)}</b></div>
    <div><span>Product discount</span><b className="green">−{money(mrp - subtotal)}</b></div>
    <div><span>Subtotal after discount</span><b>{money(subtotal)}</b></div>
    <div><span>Coupon discount</span><b className="green">−{money(couponDiscount)}</b></div>
    <div><span>Delivery {delivery === 0 && <em>FREE</em>}</span><b>{delivery ? money(delivery) : "₹0"}</b></div>
    <div className="total-row"><span>To pay</span><strong>{money(subtotal - couponDiscount + delivery)}</strong></div>
    <p className="saving-note"><Sparkles size={14}/> You're saving {money(mrp - subtotal + couponDiscount)} on this order</p>
  </div>;
}