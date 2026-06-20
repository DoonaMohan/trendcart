import { useMemo, useState } from "react";
import products from "./products";
import ProductCard from "./ProductCard";
import "./App.css";

const CATEGORIES = ["All", ...new Set(products.map((p) => p.category))];

function Navbar({ cartCount }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { label: "Home", href: "#home" },
    { label: "Products", href: "#products" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <a href="#home" className="logo">
          <span className="logo-mark">T</span>
          TrendCart
        </a>

        <nav className={`nav-links ${menuOpen ? "nav-links-open" : ""}`}>
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="nav-link"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="navbar-actions">
          <a href="#products" className="cart-link" aria-label="Cart">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="cart-icon">
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 1.81-4.804 2.02-7.5H5.106M7.5 14.25L5.106 5.272" />
            </svg>
            {cartCount > 0 && <span className="cart-count-badge">{cartCount}</span>}
          </a>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label="Toggle menu"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <span className="hero-eyebrow">🔥 New season drops are live</span>
        <h1 className="hero-heading">
          Shop what's <span className="hero-heading-accent">trending</span> right now
        </h1>
        <p className="hero-subheading">
          Curated electronics, fashion, home goods and beauty essentials —
          all in one cart, all at prices that actually make sense.
        </p>
        <a href="#products" className="shop-now-btn">
          Shop Now
        </a>
      </div>
      <div className="hero-glow" aria-hidden="true" />
    </section>
  );
}

function SearchBar({ value, onChange }) {
  return (
    <div className="search-bar">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="search-icon">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
      </svg>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search products..."
        className="search-input"
      />
    </div>
  );
}

function CategoryFilters({ active, onSelect }) {
  return (
    <div className="category-filters">
      {CATEGORIES.map((cat) => (
        <button
          key={cat}
          className={`category-pill ${active === cat ? "category-pill-active" : ""}`}
          onClick={() => onSelect(cat)}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}

function Footer() {
  const socials = [
    { label: "Instagram", icon: "📷" },
    { label: "Twitter", icon: "🐦" },
    { label: "Facebook", icon: "📘" },
  ];

  return (
    <footer id="contact" className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <a href="#home" className="logo footer-logo">
            <span className="logo-mark">T</span>
            TrendCart
          </a>
          <p className="footer-tagline">
            Trend-forward shopping, delivered fast.
          </p>
        </div>

        <div id="about" className="footer-col">
          <h4 className="footer-heading">About</h4>
          <p className="footer-text">
            TrendCart is a demo storefront built to showcase a modern,
            responsive React shopping experience.
          </p>
        </div>

        <div className="footer-col">
          <h4 className="footer-heading">Contact</h4>
          <p className="footer-text">support@trendcart.com</p>
          <p className="footer-text">+1 (555) 010-2030</p>
          <p className="footer-text">221B Market Street, Trend City</p>
        </div>

        <div className="footer-col">
          <h4 className="footer-heading">Follow Us</h4>
          <div className="footer-socials">
            {socials.map((s) => (
              <a key={s.label} href="#" className="social-icon" aria-label={s.label}>
                {s.icon}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} TrendCart. All rights reserved.
      </div>
    </footer>
  );
}

export default function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [cartCount, setCartCount] = useState(0);
  const [toast, setToast] = useState("");

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = activeCategory === "All" || p.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, activeCategory]);

  const handleAddToCart = (product) => {
    setCartCount((count) => count + 1);
    setToast(`${product.name} added to cart`);
    window.clearTimeout(handleAddToCart._t);
    handleAddToCart._t = window.setTimeout(() => setToast(""), 2000);
  };

  return (
    <div className="app">
      <Navbar cartCount={cartCount} />
      <Hero />

      <section id="products" className="products-section">
        <div className="products-heading-row">
          <div>
            <h2 className="section-title">Shop Our Products</h2>
            <p className="section-subtitle">8 handpicked items, updated weekly</p>
          </div>
          <SearchBar value={searchTerm} onChange={setSearchTerm} />
        </div>

        <CategoryFilters active={activeCategory} onSelect={setActiveCategory} />

        {filteredProducts.length === 0 ? (
          <p className="no-results">No products match your search.</p>
        ) : (
          <div className="product-grid">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} onAddToCart={handleAddToCart} />
            ))}
          </div>
        )}
      </section>

      <Footer />

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}
