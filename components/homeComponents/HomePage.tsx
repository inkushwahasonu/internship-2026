"use client";
import React, { useState, useEffect } from "react";
import "./HomePage.css";
import Header from "../layouts/Header";
import HomeBanner from "./HomeBanner";
import HomeCategory from "./HomeCategory";
import Footer from "../layouts/Footer";
import FeaturedProducts from "./FeaturedProducts";

// Product Interface
interface Product {
  id: number;
  title: string;
  category: string;
  price: number;
  oldPrice?: number;
  rating: number;
  reviews: number;
  badge?: string;
  image: string;
}

// Category Interface
interface Category {
  id: number;
  name: string;
  image: string;
}

const HomePage = () => {
  // State Management
  const [cartCount, setCartCount] = useState<number>(0);
  const [toast, setToast] = useState<{ show: boolean; message: string }>({
    show: false,
    message: "",
  });
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Custom Toast Timer
  useEffect(() => {
    if (toast.show) {
      const timer = setTimeout(() => {
        setToast({ show: false, message: "" });
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [toast.show]);

  // Mock Data
  const categories: Category[] = [
    {
      id: 1,
      name: "Electronics",
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=400&q=80",
    },
    {
      id: 2,
      name: "Clothing",
      image:
        "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=400&q=80",
    },
    {
      id: 3,
      name: "Home & Living",
      image:
        "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=400&q=80",
    },
    {
      id: 4,
      name: "Sports & Wellness",
      image:
        "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=400&q=80",
    },
  ];

  const products: Product[] = [
    {
      id: 1,
      title: "Premium Noise-Cancelling Headphones",
      category: "Electronics",
      price: 189.99,
      oldPrice: 249.99,
      rating: 4.8,
      reviews: 124,
      badge: "SALE",
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=500&q=80",
    },
    {
      id: 2,
      title: "Minimalist Leather Smart Watch",
      category: "Electronics",
      price: 149.5,
      rating: 4.5,
      reviews: 82,
      badge: "NEW",
      image:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=500&q=80",
    },
    {
      id: 3,
      title: "Organic Cotton Casual Jacket",
      category: "Clothing",
      price: 85.0,
      rating: 4.9,
      reviews: 215,
      image:
        "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=500&q=80",
    },
    {
      id: 4,
      title: "Ergonomic Drip Coffee Maker",
      category: "Home & Living",
      price: 45.99,
      oldPrice: 59.99,
      rating: 4.2,
      reviews: 47,
      image:
        "https://images.unsplash.com/photo-1517256064527-09c53b2d0bc6?auto=format&fit=crop&w=500&q=80",
    },
  ];

  // Handlers
  const handleAddToCart = (productTitle: string) => {
    setCartCount((prev) => prev + 1);
    setToast({
      show: true,
      message: `"${productTitle}" added to shopping cart!`,
    });
  };

  const handleSubscribe = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const target = e.target as HTMLFormElement;
    const emailInput = target.elements.namedItem("email") as HTMLInputElement;
    if (emailInput.value) {
      setToast({
        show: true,
        message: `Successfully subscribed! Check your inbox at ${emailInput.value}`,
      });
      target.reset();
    }
  };

  return (
    <div className="store-container">
      <Header />
      {/* Header section with Navbar */}
      <HomeBanner />
      {/* Main marketing Content */}
      <HomeCategory />
      <FeaturedProducts />
      <Footer />
      <main>
        {/* Hero Area */}

        {/* Featured Products dynamic grid */}
        <section id="featured-products" className="section section--grey">
          <div className="container">
            <div className="section-header">
              <h2 className="section-title">Featured Products</h2>
              <a href="#all-products" className="section-link">
                View All Products
              </a>
            </div>
            <div className="product-grid">
              {products
                .filter((p) =>
                  p.title.toLowerCase().includes(searchQuery.toLowerCase()),
                )
                .map((product) => (
                  <article className="product-card" key={product.id}>
                    {product.badge && (
                      <span
                        className={`product-card__badge ${product.badge === "NEW" ? "product-card__badge--new" : ""}`}
                      >
                        {product.badge}
                      </span>
                    )}
                    <div className="product-card__img-wrap">
                      <img
                        src={product.image}
                        alt={product.title}
                        className="product-card__img"
                      />
                    </div>
                    <div className="product-card__content">
                      <span className="product-card__meta">
                        {product.category}
                      </span>
                      <h3 className="product-card__title" title={product.title}>
                        {product.title}
                      </h3>
                      <div className="product-card__rating">
                        <span className="star-icon">★</span>
                        <span style={{ fontSize: "13px", fontWeight: "bold" }}>
                          {product.rating}
                        </span>
                        <span className="rating-text">
                          ({product.reviews} reviews)
                        </span>
                      </div>
                      <div className="product-card__footer">
                        <div className="price-container">
                          <span className="price-new">
                            ${product.price.toFixed(2)}
                          </span>
                          {product.oldPrice && (
                            <span className="price-old">
                              ${product.oldPrice.toFixed(2)}
                            </span>
                          )}
                        </div>
                        <button
                          className="add-cart-button"
                          onClick={() => handleAddToCart(product.title)}
                          aria-label={`Add ${product.title} to Cart`}
                        >
                          <svg
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.5"
                          >
                            <line x1="12" y1="5" x2="12" y2="19"></line>
                            <line x1="5" y1="12" x2="19" y2="12"></line>
                          </svg>
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
            </div>
          </div>
        </section>

        {/* Newsletter conversion banner */}
        <section className="newsletter">
          <div className="container">
            <div className="newsletter__envelope">✉</div>
            <h2 className="newsletter__title">Unlock Extra Membership Perks</h2>
            <p className="newsletter__subtitle">
              Sign up to our mailing list and save $15 on your first verified
              cart purchase.
            </p>
            <form className="newsletter__form" onSubmit={handleSubscribe}>
              <input
                type="email"
                name="email"
                className="newsletter__input"
                placeholder="Enter your personal email..."
                required
              />
              <button type="submit" className="newsletter__btn">
                Join Newsletter
              </button>
            </form>
          </div>
        </section>
      </main>

      {/* Footer Area */}
      <footer className="footer">
        <div className="container">
          <div className="footer__grid">
            <div>
              <div className="footer__brand-title">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                >
                  <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                  <polyline points="9 22 9 12 15 12 15 22"></polyline>
                </svg>
                <span>ShopEase</span>
              </div>
              <p className="footer__desc">
                Building the future of convenient online shopping. We provide
                verified authentic items straight to your doorstep.
              </p>
              <div className="footer__socials">
                <a href="#facebook" className="social-link">
                  f
                </a>
                <a href="#twitter" className="social-link">
                  t
                </a>
                <a href="#instagram" className="social-link">
                  i
                </a>
              </div>
            </div>
            <div>
              <h4 className="footer__col-title">Browse</h4>
              <ul className="footer__links">
                <li className="footer__link-item">
                  <a href="#store" className="footer__link">
                    Store Locations
                  </a>
                </li>
                <li className="footer__link-item">
                  <a href="#shipping" className="footer__link">
                    Delivery Estimates
                  </a>
                </li>
                <li className="footer__link-item">
                  <a href="#careers" className="footer__link">
                    Careers
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="footer__col-title">Support</h4>
              <ul className="footer__links">
                <li className="footer__link-item">
                  <a href="#help" className="footer__link">
                    Help Center
                  </a>
                </li>
                <li className="footer__link-item">
                  <a href="#returns" className="footer__link">
                    Refund Policies
                  </a>
                </li>
                <li className="footer__link-item">
                  <a href="#contact" className="footer__link">
                    Submit Ticket
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="footer__col-title">Legal</h4>
              <ul className="footer__links">
                <li className="footer__link-item">
                  <a href="#privacy" className="footer__link">
                    Privacy Terms
                  </a>
                </li>
                <li className="footer__link-item">
                  <a href="#terms" className="footer__link">
                    Terms of Service
                  </a>
                </li>
                <li className="footer__link-item">
                  <a href="#cookies" className="footer__link">
                    Cookie Settings
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="footer__bottom">
            <p>
              &copy; {new Date().getFullYear()} ShopEase Next.js Project. All
              rights reserved.
            </p>
          </div>
        </div>
      </footer>

      {/* Interactive alert toast */}
      <div className={`toast ${toast.show ? "toast--show" : ""}`} role="alert">
        <span className="toast__icon">✓</span>
        <span>{toast.message}</span>
      </div>
    </div>
  );
};
export default HomePage;
