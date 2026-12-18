import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, BadgeCheck, Check, ChevronDown,
  ChevronRight, CreditCard, Heart, LockKeyhole, Menu, Minus, Plus, Search, ShieldCheck,
  ShoppingBag, SlidersHorizontal, Sparkles, Tag, Trash2, Truck, X, Zap, Banknote,
  Landmark, Smartphone, RotateCcw, PackageCheck
} from "lucide-react";
import { products, coupons } from "./data";

const money = (n) => "₹" + Math.round(n).toLocaleString("en-IN");
const discount = (p) => Math.round((1 - p.price / p.mrp) * 100);
const readStore = () => {
  try { return JSON.parse(localStorage.getItem("sole-society-bag") || "[]"); }
  catch { return []; }
};

function Footer() {
  return <footer className="footer"><span>SOLE SOCIETY®</span><span>Made with ❤️ by Md Sameer</span><span>MOVE DIFFERENT. 2026</span></footer>;
}
function Header({ page, count, wishlistCount, go, onBag, onWishlist }) {
  return <header className="header">
    <button className="mobile-menu icon-btn" aria-label="Menu"><Menu size={19}/></button>
    <button className="wordmark" onClick={() => go("shop")} aria-label="Sole Society home">SOLE<span>•</span>SOCIETY<sup>®</sup></button>
    <nav className="nav">
      <button className={page === "shop" ? "active" : ""} onClick={() => go("shop")}>SHOP ALL</button>
      <button onClick={() => go("shop", "Running")}>RUNNING</button>
      <button onClick={() => go("shop", "Lifestyle")}>LIFESTYLE</button>
      <button onClick={() => go("shop", "Classics")}>CLASSICS</button>
    </nav>
    <div className="header-right">
      <span className="header-note">THE GOOD STUFF, ALWAYS.</span>
      <button className="wishlist-nav" onClick={onWishlist} aria-label={`Wishlist, ${wishlistCount} items`}><Heart size={17}/><span>WISHLIST</span><b>{wishlistCount}</b></button>
      <button className="bag-button" onClick={onBag} aria-label={`Shopping bag, ${count} items`}><ShoppingBag size={18}/><span>BAG</span><b>{count}</b></button>
    </div>
  </header>;
}
function ProductCard({ product, onAdd, wished, onWish, onOpen }) {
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
function PriceBreakdown({ subtotal, mrp, couponDiscount, compact=false }) {
  const delivery = subtotal - couponDiscount > 999 ? 0 : 49;
  return <div className={`price-breakdown ${compact ? "compact" : ""}`}>
    <div><span>Subtotal</span><b>{money(subtotal)}</b></div>
    <div><span>Product savings</span><b className="green">−{money(mrp - subtotal)}</b></div>
    <div><span>Coupon discount</span><b className="green">−{money(couponDiscount)}</b></div>
    <div><span>Delivery {delivery === 0 && <em>FREE</em>}</span><b>{delivery ? money(delivery) : "₹0"}</b></div>
    <div className="total-row"><span>To pay</span><strong>{money(subtotal - couponDiscount + delivery)}</strong></div>
    <p className="saving-note"><Sparkles size={14}/> You're saving {money(mrp - subtotal + couponDiscount)} on this order</p>
  </div>;
}
function App() {
  const [page, setPage] = useState("shop");
  const [bag, setBag] = useState(readStore);
  const [coupon, setCoupon] = useState(null);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("featured");
  const [wishlist, setWishlist] = useState(() => { try { return JSON.parse(localStorage.getItem("sole-society-wishlist") || "[]"); } catch { return []; } });
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [detailSize, setDetailSize] = useState(null);
  const [toast, setToast] = useState("");
  const [manualCode, setManualCode] = useState("");
  const [couponError, setCouponError] = useState("");
  const [payment, setPayment] = useState("upi");
  const [upiId, setUpiId] = useState("");
  const [card, setCard] = useState({ number: "", expiry: "", cvv: "", name: "" });
  const [bank, setBank] = useState("HDFC Bank");
  const [address, setAddress] = useState({ name: "Md Sameer", phone: "98765 43210", line: "Flat 402, Lake View Residency", area: "Hafeezpet, Hyderabad", pin: "500049" });
  const [editingAddress, setEditingAddress] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [order, setOrder] = useState(null);
  const [showFilters, setShowFilters] = useState(false);
  const [lastRemoved, setLastRemoved] = useState(null);

  useEffect(() => { localStorage.setItem("sole-society-bag", JSON.stringify(bag)); }, [bag]);
  useEffect(() => { localStorage.setItem("sole-society-wishlist", JSON.stringify(wishlist)); }, [wishlist]);
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  const count = bag.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = bag.reduce((sum, item) => sum + item.price * item.qty, 0);
  const mrp = bag.reduce((sum, item) => sum + item.mrp * item.qty, 0);
  const couponDiscount = coupon ? (coupon.type === "flat" ? coupon.value : Math.min(Math.round(subtotal * coupon.value / 100), coupon.cap || Infinity)) : 0;
  const delivery = subtotal - couponDiscount > 999 ? 0 : 49;
  const total = subtotal - couponDiscount + delivery;

  const go = (p, cat) => { setPage(p); if (cat) setCategory(cat); window.scrollTo({ top: 0, behavior: "smooth" }); };
  const openProduct = (product) => { setSelectedProduct(product); setDetailSize(product.sizes[2] || product.sizes[0]); go("product"); };
  const toggleWish = (id) => setWishlist(v => v.includes(id) ? v.filter(x => x !== id) : [...v, id]);
  const add = (product, size) => {
    setBag(prev => {
      const found = prev.find(i => i.id === product.id && i.size === size);
      return found ? prev.map(i => i.id === product.id && i.size === size ? { ...i, qty: i.qty + 1 } : i) : [...prev, { ...product, size, qty: 1 }];
    });
    setToast(`${product.name} added to your bag`);
  };
  const updateQty = (id, size, delta) => setBag(prev => prev.map(i => i.id === id && i.size === size ? { ...i, qty: Math.max(1, i.qty + delta) } : i));
  const remove = (id, size) => {
    const item = bag.find(i => i.id === id && i.size === size);
    if (!item) return;
    setLastRemoved(item);
    setBag(prev => prev.filter(i => !(i.id === id && i.size === size)));
    if (coupon && subtotal - item.price * item.qty < coupon.min) setCoupon(null);
    setToast("Item removed · Undo");
  };
  const changeSize = (item, nextSize) => {
    if (Number(nextSize) === item.size) return;
    setBag(prev => {
      const existing = prev.find(i => i.id === item.id && i.size === Number(nextSize));
      if (existing) return prev.filter(i => !(i.id === item.id && i.size === item.size)).map(i => i.id === item.id && i.size === Number(nextSize) ? { ...i, qty: i.qty + item.qty } : i);
      return prev.map(i => i.id === item.id && i.size === item.size ? { ...i, size: Number(nextSize) } : i);
    });
    setToast(`Size changed to UK ${nextSize}`);
  };
  const saveForLater = (item) => {
    setWishlist(prev => prev.includes(item.id) ? prev : [...prev, item.id]);
    setBag(prev => prev.filter(i => !(i.id === item.id && i.size === item.size)));
    if (coupon && subtotal - item.price * item.qty < coupon.min) setCoupon(null);
    setLastRemoved(null);
    setToast("Saved to your wishlist");
  };
  const undoRemove = () => { if (lastRemoved) { setBag(prev => [...prev, lastRemoved]); setLastRemoved(null); setToast("Item restored"); } };
  const applyCoupon = (c) => {
    if (subtotal < c.min) { setCouponError(`Add ${money(c.min - subtotal)} more to unlock this offer.`); return; }
    setCoupon(c); setCouponError(""); setManualCode(""); setToast(`${c.code} applied successfully`); go("bag");
  };
  const submitCode = () => {
    const c = coupons.find(x => x.code.toLowerCase() === manualCode.trim().toLowerCase());
    if (!c) { setCouponError("That code doesn't look right. Check it and try again."); return; }
    applyCoupon(c);
  };
  const visibleProducts = useMemo(() => {
    let list = products.filter(p => (category === "All" || p.category === category) && `${p.brand} ${p.name}`.toLowerCase().includes(query.toLowerCase()));
    if (sort === "low") list.sort((a,b) => a.price - b.price);
    if (sort === "high") list.sort((a,b) => b.price - a.price);
    if (sort === "discount") list.sort((a,b) => discount(b) - discount(a));
    return list;
  }, [category, query, sort]);

  const validUpi = /^[\w.-]{2,}@[a-zA-Z]{2,}$/.test(upiId.trim());
  const validCard = card.number.replace(/\s/g,"").length === 16 && /^(0[1-9]|1[0-2])\/\d{2}$/.test(card.expiry) && /^\d{3,4}$/.test(card.cvv) && card.name.trim().length > 2;
  const paymentValid = payment === "upi" ? validUpi : payment === "card" ? validCard : payment === "bank" ? !!bank : true;
  const pay = () => {
    if (!paymentValid || processing || !bag.length) return;
    if (payment === "upi" && upiId.toLowerCase() === "fail@upi") { setToast("Payment failed. Please check your UPI ID and retry."); return; }
    setProcessing(true);
    setTimeout(() => {
      const now = new Date();
      setOrder({ id: "SS" + now.getFullYear() + String(now.getMonth()+1).padStart(2,"0") + String(now.getDate()).padStart(2,"0") + Math.floor(1000 + Math.random()*9000), amount: total, method: payment === "upi" ? `UPI · ${upiId}` : payment === "card" ? "Card ending " + card.number.replace(/\s/g,"").slice(-4) : payment === "bank" ? `Net banking · ${bank}` : "Cash on delivery", date: now.toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" }), items: bag.map(i => ({...i})), delivery: new Date(now.getTime() + 5*86400000).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) });
      setProcessing(false); setPage("success"); window.scrollTo(0,0);
    }, 1500);
  };
  const finish = () => { setBag([]); setCoupon(null); setOrder(null); setPayment("upi"); setUpiId(""); setCard({number:"",expiry:"",cvv:"",name:""}); go("shop"); };

  return <div className="app-shell">
    <div className="announcement"><span>COMPLIMENTARY DELIVERY ON ORDERS ABOVE ₹999</span><span>CURATED FOR THE CULTURE · EST. 2026</span></div>
    <Header page={page} count={count} wishlistCount={wishlist.length} go={go} onBag={() => go("bag")} onWishlist={() => go("wishlist")}/>
    <main>
      {page === "shop" && <>
        <section className="hero">
          <div className="hero-copy"><div className="eyebrow"><span className="eyebrow-line"/> THE EVERYDAY ICONS / VOL. 01</div><h1>GOOD SHOES.<br/><i>GOOD MOOD.</i><br/>NO COMPROMISE.</h1><p>Pairs with purpose. A considered collection of everyday legends, made to move with you.</p><button className="dark-cta" onClick={() => document.getElementById("catalogue")?.scrollIntoView({behavior:"smooth"})}>EXPLORE THE COLLECTION <ArrowDown size={15}/></button><div className="hero-foot"><span>01 — 12 / THE ROTATION</span><span>HYDERABAD · INDIA</span></div></div>
          <div className="hero-visual"><img src="https://images.unsplash.com/photo-1552346154-21d32810aba3?w=1400&q=90" alt="Featured statement sneaker"/><div className="hero-sticker">WALK<br/>YOUR<br/><b>WAY.</b></div><div className="hero-image-caption"><span>THE DAILY ROTATION</span><span>01 / 04</span></div></div>
        </section>
        <section className="ticker"><div>LESS SCROLL. MORE SOLE. ✳ GOOD TASTE IS A DAILY THING. ✳ FIND YOUR NEXT FAVOURITE. ✳&nbsp;</div></section>
        <section className="catalogue section-wrap" id="catalogue">
          <div className="section-heading"><div><div className="eyebrow">THE LINEUP / 2026</div><h2>THE <i>ROTATION.</i></h2></div><span className="result-count">({String(visibleProducts.length).padStart(2,"0")} PAIRS)</span></div>
          <div className="toolbar">
            <div className="search-box"><Search size={16}/><input aria-label="Search sneakers" placeholder="Search your next pair..." value={query} onChange={e=>setQuery(e.target.value)}/>{query && <button onClick={()=>setQuery("")} aria-label="Clear search"><X size={14}/></button>}</div>
            <div className="filter-group">{["All","Running","Lifestyle","Classics"].map(c=><button key={c} className={category===c?"filter-active":""} onClick={()=>setCategory(c)}>{c}</button>)}</div>
            <label className="sort-select"><SlidersHorizontal size={15}/><select value={sort} onChange={e=>setSort(e.target.value)} aria-label="Sort products"><option value="featured">Featured</option><option value="low">Price: Low to high</option><option value="high">Price: High to low</option><option value="discount">Biggest discount</option></select><ChevronDown size={14}/></label>
          </div>
          {visibleProducts.length ? <div className="product-grid">{visibleProducts.map(p=><ProductCard key={p.id} product={p} onAdd={add} wished={wishlist.includes(p.id)} onWish={toggleWish} onOpen={openProduct}/>)}</div> : <div className="empty-search"><Search size={28}/><h3>No pairs found.</h3><p>Try a different search or category.</p><button className="outline-cta" onClick={()=>{setQuery("");setCategory("All");}}>CLEAR FILTERS</button></div>}
        </section>
        <section className="editorial"><div><div className="eyebrow">A NOTE FROM THE CLUB</div><h2>YOUR NEXT<br/><i>FAVOURITE</i><br/>IS OUT THERE.</h2></div><p>We believe the right pair does more than finish an outfit. It changes the way you carry yourself. Find the pair that feels like you.</p><span className="editorial-mark">SS—01</span></section>
      </>}
      {page === "product" && selectedProduct && <section className="detail-wrap">
        <button className="detail-back" onClick={() => go("shop")}><ArrowLeft size={15}/> BACK TO SHOP</button>
        <div className="detail-grid"><div className="detail-photo"><img src={selectedProduct.image} alt={`${selectedProduct.brand} ${selectedProduct.name}`} onError={e => {e.currentTarget.src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900&q=80";}}/>{selectedProduct.tag && <span className="product-tag">{selectedProduct.tag}</span>}</div>
        <div className="detail-copy"><span className="detail-brand">{selectedProduct.brand} / SOLE SOCIETY EDIT</span><h1>{selectedProduct.name}</h1><p>{selectedProduct.description || `A considered everyday pair from ${selectedProduct.brand}. Designed to bring comfort, character and confidence to your daily rotation.`}</p><div className="detail-price"><b>{money(selectedProduct.price)}</b><del>{money(selectedProduct.mrp)}</del><span>{discount(selectedProduct)}% OFF</span></div><span className="detail-label">SELECT YOUR UK SIZE</span><div className="detail-sizes">{selectedProduct.sizes.map(size => <button key={size} className={detailSize===size?"selected":""} onClick={()=>setDetailSize(size)}>{size}</button>)}</div><div className="detail-actions"><button className="dark-cta" onClick={()=>{add(selectedProduct,detailSize);go("bag");}}>ADD TO BAG · {money(selectedProduct.price)} <ArrowRight size={16}/></button><button className={`detail-wish ${wishlist.includes(selectedProduct.id)?"wished":""}`} onClick={()=>toggleWish(selectedProduct.id)} aria-label="Toggle wishlist"><Heart fill={wishlist.includes(selectedProduct.id)?"currentColor":"none"}/></button></div><p className="field-hint">Free delivery on orders above ₹999. Easy 7-day returns.</p></div></div>
      </section>}
      {page === "wishlist" && <section className="page-wrap"><div className="breadcrumb"><button onClick={()=>go("shop")}>SHOP</button><ChevronRight size={13}/><span>WISHLIST</span></div><div className="wishlist-heading"><div><div className="eyebrow">SAVED FOR LATER</div><h1>YOUR <i>WISHLIST.</i></h1><p className="page-subtitle">The pairs you have your eye on.</p></div><span className="result-count">{wishlist.length} SAVED</span></div>{wishlist.length ? <div className="product-grid">{products.filter(p=>wishlist.includes(p.id)).map(p=><ProductCard key={p.id} product={p} onAdd={add} wished onWish={toggleWish} onOpen={openProduct}/>)}</div> : <div className="wishlist-empty"><Heart size={30}/><h2>NOTHING SAVED.<br/><i>YET.</i></h2><p>Tap the heart on any pair to keep it close.</p><button className="dark-cta" onClick={()=>go("shop")}>EXPLORE THE COLLECTION <ArrowRight size={15}/></button></div>}</section>}
      {page === "bag" && <section className="page-wrap">
        <div className="breadcrumb"><button onClick={()=>go("shop")}>SHOP</button><ChevronRight size={13}/><span>YOUR BAG</span></div>
        <div className="page-title-row"><div><div className="eyebrow">THE GOOD CHOICES</div><h1>YOUR <i>BAG.</i></h1></div><span className="result-count">{count} {count===1?"ITEM":"ITEMS"}</span></div>
        {!bag.length ? <div className="empty-bag"><div className="empty-icon"><ShoppingBag size={30}/></div><div className="eyebrow">NOTHING IN HERE. YET.</div><h2>GOOD THINGS<br/><i>TAKE STEPS.</i></h2><p>Your next favourite pair is waiting to be found.</p><button className="dark-cta" onClick={()=>go("shop")}>BACK TO THE GOOD STUFF <ArrowRight size={15}/></button></div> :
        <div className="bag-layout"><div className="bag-items"><div className="bag-list-head"><span>PRODUCT</span><span>QUANTITY</span><span>SUBTOTAL</span></div>
          {bag.map(item=><div className="bag-item" key={`${item.id}-${item.size}`}><img src={item.image} alt={item.name}/><div className="bag-item-info"><span className="product-brand">{item.brand}</span><h3>{item.name}</h3><span className="muted">Colour: {item.color}</span><div className="cart-size-picker"><span>UK SIZE</span><div>{item.sizes.map(size=><button key={size} className={item.size===size?"selected":""} aria-pressed={item.size===size} onClick={()=>changeSize(item,size)}>{size}</button>)}</div></div><div className="cart-item-actions"><button className="save-later-link" onClick={()=>saveForLater(item)}><Heart size={13}/> SAVE FOR LATER</button><button className="remove-link" onClick={()=>remove(item.id,item.size)}><Trash2 size={13}/> REMOVE</button></div></div><div className="qty-control"><button onClick={()=>updateQty(item.id,item.size,-1)} aria-label="Decrease quantity"><Minus size={13}/></button><span>{item.qty}</span><button onClick={()=>updateQty(item.id,item.size,1)} aria-label="Increase quantity"><Plus size={13}/></button></div><div className="item-subtotal"><b>{money(item.price*item.qty)}</b><del>{money(item.mrp*item.qty)}</del></div></div>)}
          <button className="continue-link" onClick={()=>go("shop")}><ArrowLeft size={15}/> CONTINUE SHOPPING</button>
          {lastRemoved && <button className="undo-link" onClick={undoRemove}><RotateCcw size={13}/> Undo last removal</button>}
        </div><aside className="summary-card"><div className="summary-head"><span>THE DAMAGE (IN A GOOD WAY)</span><span>01</span></div><div className="shipping-progress"><div className="shipping-progress-copy">{subtotal-couponDiscount > 999 ? <><b>YOU UNLOCKED FREE DELIVERY!</b><span>Good choice. Delivery is on us.</span></> : <><b>{money(Math.max(0,1000-(subtotal-couponDiscount)))} AWAY FROM FREE DELIVERY</b><span>Add a little more to get delivery on us.</span></>}</div><div className="shipping-track"><span style={{width:`${Math.min(100,Math.max(0,(subtotal-couponDiscount)/1000*100))}%`}}/></div></div><div className="coupon-applied">{coupon ? <><div className="coupon-icon"><Tag size={17}/></div><div><b>{coupon.code}</b><small>Offer applied · {money(couponDiscount)} off</small></div><button onClick={()=>{setCoupon(null);setToast("Coupon removed");}} aria-label="Remove coupon"><X size={16}/></button></> : <><div className="coupon-icon"><Tag size={17}/></div><div><b>Got a code?</b><small>There might be a deal with your name on it.</small></div><button onClick={()=>go("coupons")}>VIEW <ChevronRight size={14}/></button></>}</div>
          <PriceBreakdown subtotal={subtotal} mrp={mrp} couponDiscount={couponDiscount}/><button className="dark-cta full-cta" onClick={()=>go("checkout")}>CHECKOUT · {money(total)} <ArrowRight size={16}/></button><div className="secure-note"><LockKeyhole size={13}/> SECURE CHECKOUT · MOCK PAYMENT</div></aside></div>}
      </section>}
      {page === "coupons" && <section className="page-wrap">
        <div className="breadcrumb"><button onClick={()=>go("bag")}>YOUR BAG</button><ChevronRight size={13}/><span>OFFERS</span></div>
        <div className="page-title-row"><div><div className="eyebrow">A LITTLE SOMETHING EXTRA</div><h1>GOOD DEALS.<br/><i>GREAT FEELING.</i></h1><p className="page-subtitle">One code. One little win. Pick the offer that works for you.</p></div><div className="coupon-total"><Tag size={23}/><b>05</b><span>OFFERS TO<br/>EXPLORE</span></div></div>
        <div className="manual-code"><div><span className="eyebrow">HAVE A CODE?</span><p>Drop it here. We'll do the maths.</p></div><div className="code-entry"><input value={manualCode} onChange={e=>{setManualCode(e.target.value.toUpperCase());setCouponError("");}} placeholder="ENTER CODE" aria-label="Enter coupon code"/><button onClick={submitCode}>APPLY <ArrowRight size={14}/></button></div></div>
        {couponError && <p className="form-error">{couponError}</p>}
        <div className="coupon-section-head"><div><div className="eyebrow">FOR YOUR CURRENT BAG · {money(subtotal)}</div><h2>ON THE <i>TABLE.</i></h2></div><span className="result-count">AVAILABLE OFFERS</span></div>
        <div className="coupon-grid">{coupons.filter(c=>subtotal>=c.min).map((c,i)=><CouponCard key={c.code} c={c} active={coupon?.code===c.code} best={i===0} onApply={applyCoupon}/>)}</div>
        {coupons.some(c=>subtotal<c.min) && <><div className="coupon-section-head unavailable-head"><div><div className="eyebrow">ALMOST THERE</div><h2>NOT QUITE <i>YET.</i></h2></div><span className="result-count">UNLOCK WITH A LITTLE MORE</span></div><div className="coupon-grid">{coupons.filter(c=>subtotal<c.min).map(c=><CouponCard key={c.code} c={c} unavailable active={false} onApply={applyCoupon} gap={c.min-subtotal}/>)}</div></>}
        <button className="continue-link coupon-back" onClick={()=>go("bag")}><ArrowLeft size={15}/> BACK TO YOUR BAG</button>
      </section>}
      {page === "checkout" && <section className="page-wrap checkout-wrap">
        <div className="breadcrumb"><button onClick={()=>go("bag")}>YOUR BAG</button><ChevronRight size={13}/><span>CHECKOUT</span></div>
        <div className="page-title-row"><div><div className="eyebrow">ALMOST YOURS</div><h1>THE FINAL <i>STEP.</i></h1><p className="page-subtitle">A few details and these beauties are on their way.</p></div><div className="trust-mark"><ShieldCheck size={21}/><span>SAFE & SECURE<br/>MOCK CHECKOUT</span></div></div>
        <div className="checkout-layout"><div className="checkout-main">
          <section className="checkout-section"><div className="checkout-section-title"><span className="step-no">01</span><div><h2>WHERE TO?</h2><p>Delivery address</p></div><button className="text-action" onClick={()=>setEditingAddress(!editingAddress)}>{editingAddress?"CANCEL":"EDIT ADDRESS"}</button></div>
            {editingAddress ? <div className="address-form"><div className="form-two"><label>FULL NAME<input value={address.name} onChange={e=>setAddress({...address,name:e.target.value})}/></label><label>PHONE NUMBER<input value={address.phone} onChange={e=>setAddress({...address,phone:e.target.value})}/></label></div><label>ADDRESS<input value={address.line} onChange={e=>setAddress({...address,line:e.target.value})}/></label><div className="form-two"><label>AREA / CITY<input value={address.area} onChange={e=>setAddress({...address,area:e.target.value})}/></label><label>PIN CODE<input value={address.pin} maxLength="6" onChange={e=>setAddress({...address,pin:e.target.value.replace(/\D/g,"")})}/></label></div><button className="outline-cta" onClick={()=>{if(address.name&&address.phone.length>=10&&address.line&&address.pin.length===6){setEditingAddress(false);setToast("Delivery address updated");}else setToast("Please complete all address fields");}}>SAVE ADDRESS</button></div> :
            <div className="address-card"><div className="address-pin"><Truck size={19}/></div><div><div className="address-name">{address.name} <span>HOME</span></div><p>{address.line}, {address.area} — {address.pin}</p><p className="muted">+91 {address.phone}</p></div><BadgeCheck className="address-check" size={19}/></div>}
          </section>
          <section className="checkout-section payment-section"><div className="checkout-section-title"><span className="step-no">02</span><div><h2>HOW TO PAY?</h2><p>Pick what works for you</p></div></div>
            <div className="payment-tabs">{[{id:"upi",label:"UPI",icon:Smartphone},{id:"card",label:"CARD",icon:CreditCard},{id:"bank",label:"NET BANKING",icon:Landmark},{id:"cod",label:"CASH ON DELIVERY",icon:Banknote}].map(m=><button key={m.id} className={payment===m.id?"payment-tab active":"payment-tab"} onClick={()=>setPayment(m.id)}><m.icon size={17}/><span>{m.label}</span></button>)}</div>
            {payment==="upi" && <div className="payment-panel"><div className="upi-apps"><div className="upi-app gpay">G<span>Pay</span></div><div className="upi-app phonepe">पे<span>PhonePe</span></div><div className="upi-app paytm">pay<span>tm</span></div></div><label className="field-label">YOUR UPI ID<input value={upiId} onChange={e=>setUpiId(e.target.value)} placeholder="name@bank" autoComplete="off"/></label><p className="field-hint">Try <b>fail@upi</b> to preview the payment failure and retry flow.</p>{upiId && !validUpi && <p className="form-error">Enter a valid UPI ID, like name@okaxis.</p>}</div>}
            {payment==="card" && <div className="payment-panel"><label className="field-label">CARDHOLDER NAME<input value={card.name} onChange={e=>setCard({...card,name:e.target.value})} placeholder="Name on card"/></label><label className="field-label">CARD NUMBER<input value={card.number} onChange={e=>setCard({...card,number:e.target.value.replace(/\D/g,"").slice(0,16).replace(/(\d{4})(?=\d)/g,"$1 ")})} placeholder="0000 0000 0000 0000" inputMode="numeric"/></label><div className="form-two"><label className="field-label">EXPIRY (MM/YY)<input value={card.expiry} onChange={e=>{let v=e.target.value.replace(/\D/g,"").slice(0,4);if(v.length>2)v=v.slice(0,2)+"/"+v.slice(2);setCard({...card,expiry:v});}} placeholder="MM/YY"/></label><label className="field-label">CVV<input type="password" value={card.cvv} onChange={e=>setCard({...card,cvv:e.target.value.replace(/\D/g,"").slice(0,4)})} placeholder="•••" inputMode="numeric"/></label></div><p className="field-hint">Demo only — never enter real card details. Any valid-looking mock details work.</p></div>}
            {payment==="bank" && <div className="payment-panel"><label className="field-label">CHOOSE YOUR BANK<select className="bank-select" value={bank} onChange={e=>setBank(e.target.value)}>{["HDFC Bank","ICICI Bank","State Bank of India","Axis Bank","Kotak Mahindra Bank","Bank of Baroda","Punjab National Bank","IndusInd Bank"].map(b=><option key={b}>{b}</option>)}</select></label><p className="field-hint">You'll see a simulated bank authorisation. No external banking page opens.</p></div>}
            {payment==="cod" && <div className="payment-panel cod-panel"><Banknote size={24}/><div><b>Pay when your pair arrives.</b><p>{total < 5000 ? "Cash on delivery is available for this order." : "COD is available only for orders below ₹5,000. Choose another method for this order."}</p></div></div>}
          </section>
        </div><aside className="summary-card checkout-summary"><div className="summary-head"><span>ORDER SUMMARY</span><span>{count} ITEMS</span></div><div className="mini-items">{bag.map(i=><div key={`${i.id}-${i.size}`}><img src={i.image} alt=""/><span>{i.name}<small>UK {i.size} · Qty {i.qty}</small></span><b>{money(i.price*i.qty)}</b></div>)}</div><PriceBreakdown subtotal={subtotal} mrp={mrp} couponDiscount={couponDiscount} compact/><button className="dark-cta full-cta pay-cta" disabled={!paymentValid || processing || (payment==="cod" && total>=5000) || !bag.length} onClick={pay}>{processing ? <><span className="spinner"/> PROCESSING...</> : <>PAY {money(total)} <ArrowRight size={16}/></>}</button><div className="secure-note"><LockKeyhole size={13}/> YOUR PAYMENT IS SIMULATED & SECURE</div></aside></div>
      </section>}
      {page === "success" && order && <section className="success-page"><div className="success-confetti">✳　✦　✳</div><div className="success-check"><Check size={38}/></div><div className="eyebrow">THAT'S A GOOD CHOICE.</div><h1>IT'S <i>YOURS.</i></h1><p className="success-sub">Your order is confirmed. Your next favourite pair is officially on its way.</p><div className="order-ticket"><div className="ticket-top"><span>SOLE SOCIETY / ORDER CONFIRMATION</span><PackageCheck size={20}/></div><div className="order-number"><small>ORDER NUMBER</small><b>{order.id}</b></div><div className="ticket-grid"><div><small>AMOUNT PAID</small><b>{money(order.amount)}</b></div><div><small>PAYMENT METHOD</small><b>{order.method}</b></div><div><small>ORDER DATE</small><b>{order.date}</b></div><div><small>EST. DELIVERY</small><b>{order.delivery}</b></div></div><div className="ticket-items"><span>IN YOUR ROTATION</span>{order.items.map(i=><div key={`${i.id}-${i.size}`}><img src={i.image} alt=""/><span>{i.brand}<b>{i.name}</b><small>UK {i.size} · Qty {i.qty}</small></span><strong>{money(i.price*i.qty)}</strong></div>)}</div><div className="ticket-bottom"><span>THANK YOU FOR MOVING DIFFERENT.</span><span>SS® — 2026</span></div></div><button className="dark-cta success-cta" onClick={finish}>CONTINUE SHOPPING <ArrowRight size={16}/></button><p className="success-footnote"><ShieldCheck size={14}/> This is a simulated order for the Quickeee engineering assignment.</p></section>}
    </main>
    <Footer/>
    {toast && <div className="toast"><span><Check size={15}/></span>{toast}{toast.includes("Undo") && <button onClick={undoRemove}>UNDO</button>}<button className="toast-close" onClick={()=>setToast("")}><X size={14}/></button></div>}
  </div>;
}
function CouponCard({c, active, unavailable=false, best=false, onApply, gap=0}) {
  return <article className={`coupon-card ${unavailable?"coupon-disabled":""} ${active?"coupon-selected":""}`}>
    <div className="coupon-card-top"><span>{best&&!unavailable?"✳ BEST OFFER":unavailable?"LOCKED OFFER":"SOLE SOCIETY / REWARD"}</span><Tag size={17}/></div>
    <div className="coupon-value">{c.type==="flat"?money(c.value):`${c.value}%`} <small>{c.type==="flat"?"OFF":`OFF · UP TO ${money(c.cap)}`}</small></div>
    <h3>{c.title}</h3><p>{c.description}</p><div className="coupon-rule"><span>MIN. ORDER {money(c.min)}</span><span>EXP. {c.expiry.toUpperCase()}</span></div>
    {unavailable ? <div className="locked-reason">ADD {money(gap)} MORE TO UNLOCK</div> : <button className={active?"coupon-apply applied":"coupon-apply"} onClick={()=>onApply(c)}>{active?"APPLIED ✓":"APPLY THIS OFFER"} <ArrowRight size={14}/></button>}
    <div className="coupon-code">{c.code}</div>
  </article>;
}

export default App;