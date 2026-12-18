import React, { useState } from "react";
import { ArrowUpRight, Heart, ArrowRight } from "lucide-react";

const discount = (p) => Math.round((1 - p.price / p.mrp) * 100);
const money = (n) => "₹" + Math.round(n).toLocaleString("en-IN");

export default function ProductCard({ product, onAdd, wished, onWish, onOpen }) {
  const [size, setSize] = useState(product.sizes[2] || product.sizes[0]);
  const [choosing, setChoosing] = useState(false);
  return <article className="product-card">
    <div className="product-image-wrap">
      <button className="product-open product-image-open" onClick={() => onOpen(product)} aria-label={`View ${product.name}`}><img src={product.image} alt={`${product.brand} ${product.name}`} loading="lazy" onError={(e) => { e.currentTarget.src = "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900&q=80"; }}/></button>
      {product.tag && <span className="product-tag">{product.tag}</span>}
      <button className={`wish-btn ${wished ? "wished" : ""}`} onClick={() => onWish(product.id)} aria-label="Add to wishlist"><Heart size={17} fill={wished ? "currentColor" : "none"}/></button>
      <button className="quick-add" onClick={() => setChoosing(!choosing)}>{choosing ? "CLOSE" : "QUICK ADD"} <ArrowUpRight size={14}/></button>
    </div>
    <div className="product-meta"><span>{product.brand}</span><span>{discount(product)}% OFF</span></div>
    <button className="product-open" onClick={() => onOpen(product)}><h3>{product.name}</h3></button>
    <div className="price-line"><strong>{money(product.price)}</strong><del>{money(product.mrp)}</del></div>
    {choosing && <div className="size-picker"><span>SELECT UK SIZE</span><div>{product.sizes.map(s => <button key={s} className={size === s ? "selected" : ""} onClick={() => setSize(s)}>{s}</button>)}</div><button className="add-confirm" onClick={() => { onAdd(product, size); setChoosing(false); }}>ADD SIZE {size} TO BAG <ArrowRight size={14}/></button></div>}
  </article>;
}