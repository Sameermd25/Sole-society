import React, { useState } from "react";
import { Menu, Sun, Moon, Heart, ShoppingBag } from "lucide-react";

export default function Header({ page, category, onNav, count, wishlistCount, go, onBag, onWishlist, theme, toggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return <header className="header">
    <button className="mobile-menu icon-btn" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={()=>setMenuOpen(v=>!v)}><Menu size={19}/></button>
    <button className="wordmark" onClick={() => go("shop")} aria-label="Sole Society home">SOLE<span>•</span>SOCIETY<sup>®</sup></button>
    <nav className={`nav ${menuOpen ? "nav-open" : ""}`} aria-label="Collections">
      {[["All", "SHOP ALL"], ["Running", "RUNNING"], ["Lifestyle", "LIFESTYLE"], ["Classics", "CLASSICS"]].map(([cat, label]) => {
        const active = page === "shop" && category === cat;
        return <button key={cat} className={active ? "active" : ""} aria-current={active ? "page" : undefined} onClick={() => { onNav(cat); setMenuOpen(false); }}>{label}</button>;
      })}
    </nav>
    <div className="header-right">
      <span className="header-note">THE GOOD STUFF, ALWAYS.</span>
      <button className="theme-toggle" onClick={toggleTheme} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`} title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}>{theme === "dark" ? <Sun size={16}/> : <Moon size={16}/>}<span>{theme === "dark" ? "LIGHT" : "DARK"}</span></button>
      <button className="wishlist-nav" onClick={onWishlist} aria-label={`Wishlist, ${wishlistCount} items`}><Heart size={17}/><span>WISHLIST</span><b>{wishlistCount}</b></button>
      <button className="bag-button" onClick={onBag} aria-label={`Shopping bag, ${count} items`}><ShoppingBag size={18}/><span>BAG</span><b>{count}</b></button>
    </div>
  </header>;
}