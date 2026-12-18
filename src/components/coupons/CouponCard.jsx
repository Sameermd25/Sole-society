import React from "react";
import { Tag, ArrowRight, Copy, ChevronDown as ChevronDownIcon } from "lucide-react";

const money = (n) => "₹" + Math.round(n).toLocaleString("en-IN");

export default function CouponCard({c, active, unavailable=false, expired=false, best=false, onApply, gap=0, reason="", expanded=false, onToggleTerms=()=>{}, onCopy=()=>{}}) {
  return <article className={`coupon-card ${unavailable?"coupon-disabled":""} ${active?"coupon-selected":""}`}>
    <div className="coupon-card-top"><span>{best&&!unavailable?"✳ BEST OFFER":unavailable?"LOCKED OFFER":"SOLE SOCIETY / REWARD"}</span><Tag size={17}/></div>
    <div className="coupon-value">{c.type==="flat"?money(c.value):`${c.value}%`} <small>{c.type==="flat"?"OFF":`OFF · UP TO ${money(c.cap)}`}</small></div>
    <h3>{c.title}</h3><p>{c.description}</p><div className="coupon-rule"><span>MIN. ORDER {money(c.min)}</span><span>EXP. {c.expiry.toUpperCase()}</span></div>
    {unavailable ? <div className="locked-reason">{expired ? (reason || `Expired on ${c.expiry}`) : `ADD ${money(gap)} MORE TO UNLOCK`}</div> : <button className={active?"coupon-apply applied":"coupon-apply"} onClick={()=>onApply(c)}>{active?"APPLIED ✓":"APPLY THIS OFFER"} <ArrowRight size={14}/></button>}
    <div className="coupon-code-row"><div className="coupon-code">{c.code}</div><button className="coupon-copy" onClick={()=>onCopy(c.code)} aria-label={`Copy ${c.code}`}><Copy size={13}/> COPY</button></div>
    <button className="coupon-terms-toggle" onClick={onToggleTerms} aria-expanded={expanded}>OFFER TERMS <ChevronDownIcon size={13}/></button>{expanded && <div className="coupon-terms">Valid on eligible orders only. Minimum spend: {money(c.min)}. {c.type==="percent"?`Discount is capped at ${money(c.cap)}.`:`Flat discount of ${money(c.value)}.`} Cannot be combined with another coupon. Expires {c.expiry}.</div>}
  </article>;
}