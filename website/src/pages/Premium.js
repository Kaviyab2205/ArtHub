import React from "react";
import "./Premium.css";

import painting from "../images/p7.jpeg";
import lamp from "../images/lamp20.jpeg";
import craft from "../images/c16.jpeg";
import art2 from "../images/p11.jpeg";
import art3 from "../images/p10.jpeg";
import customer1 from "../images/premium1.jpeg";
import customer2 from "../images/p11.jpeg";
import customer3 from "../images/c12.jpeg";

export default function Premium() {
  return (
    <div className="premium-container">
      {/* Hero Section */}
      <section className="premium-hero">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1>Experience the Art of Luxury</h1>
          <p>
            Discover handpicked premium collections — paintings, crafts, lamps, and decor designed
            to beautify your home with timeless elegance.
          </p>
          <button className="hero-btn">Explore Premium Collection</button>
        </div>
      </section>

      {/* Features */}
      <section className="premium-features">
        <h2>Why Choose Premium?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <i className="fa-solid fa-gem"></i>
            <h3>Exclusive Designs</h3>
            <p>Only premium members get early access to limited edition art and decor.</p>
          </div>
          <div className="feature-card">
            <i className="fa-solid fa-truck-fast"></i>
            <h3>Free Express Delivery</h3>
            <p>Enjoy fast and free shipping on all premium collections worldwide.</p>
          </div>
          <div className="feature-card">
            <i className="fa-solid fa-star"></i>
            <h3>Member Discounts</h3>
            <p>Save up to 30% on every purchase with exclusive seasonal offers.</p>
          </div>
          <div className="feature-card">
            <i className="fa-solid fa-headset"></i>
            <h3>Priority Support</h3>
            <p>24/7 dedicated assistance and personalized interior suggestions.</p>
          </div>
        </div>
      </section>

      {/* Product Showcase */}
      <section className="premium-showcase">
        <h2>Curated Premium Collections</h2>
        <div className="showcase-grid">
          <div className="showcase-item">
            <img src={painting} alt="Luxury Paintings" />
            <div className="showcase-text">
              <h3>Luxury Paintings</h3>
              <p>Hand-painted with precision and passion.</p>
            </div>
          </div>
          <div className="showcase-item">
            <img src={lamp} alt="Designer Lamps" />
            <div className="showcase-text">
              <h3>Designer Lamps</h3>
              <p>Modern light meets artful design.</p>
            </div>
          </div>
          <div className="showcase-item">
            <img src={craft} alt="Handcrafted Art" />
            <div className="showcase-text">
              <h3>Handcrafted Art</h3>
              <p>Authentic crafts that tell a story.</p>
            </div>
          </div>
          <div className="showcase-item">
            <img src={art2} alt="Abstract Designs" />
            <div className="showcase-text">
              <h3>Abstract Designs</h3>
              <p>Expressive creations for artistic souls.</p>
            </div>
          </div>
          <div className="showcase-item">
            <img src={art3} alt="Home Decor" />
            <div className="showcase-text">
              <h3>Home Decor</h3>
              <p>Elegance crafted for your living space.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Membership Plans */}
      <section className="membership-section">
        <h2>Premium Membership Plans</h2>
        <div className="membership-grid">
          <div className="membership-card">
            <h3>Silver</h3>
            <p className="price">₹499 / month</p>
            <ul>
              <li>5% Off on all premium items</li>
              <li>Free standard delivery</li>
              <li>Access to new collections early</li>
            </ul>
            <button className="join-btn">Join Silver</button>
          </div>

          <div className="membership-card highlight">
            <h3>Gold</h3>
            <p className="price">₹999 / month</p>
            <ul>
              <li>15% Off + early VIP access</li>
              <li>Express delivery</li>
              <li>Exclusive designer pieces</li>
            </ul>
            <button className="join-btn">Join Gold</button>
          </div>

          <div className="membership-card">
            <h3>Platinum</h3>
            <p className="price">₹1999 / month</p>
            <ul>
              <li>25% Off on all products</li>
              <li>Personal art consultant</li>
              <li>Free decor setup guidance</li>
            </ul>
            <button className="join-btn">Join Platinum</button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="premium-testimonials">
        <h2>What Our Customers Say</h2>
        <div className="testimonial-grid">
          <div className="testimonial-card">
            <img src={customer1} alt="Customer 1" />
            <p>
              “The craftsmanship and quality of the paintings are beyond expectations. My living
              room feels like an art gallery!”
            </p>
            <h4>— Aarav Sharma</h4>
          </div>
          <div className="testimonial-card">
            <img src={customer2} alt="Customer 2" />
            <p>
              “I love the exclusive designs. The lamps completely changed the vibe of my bedroom.”
            </p>
            <h4>— Diya Kapoor</h4>
          </div>
          <div className="testimonial-card">
            <img src={customer3} alt="Customer 3" />
            <p>
              “Premium membership is worth every rupee. Their delivery and support are amazing!”
            </p>
            <h4>— Rohan Nair</h4>
          </div>
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="cta-banner">
        <h2>Upgrade to Premium Today</h2>
        <p>Join our art-loving community and experience decor that inspires your soul.</p>
        <button className="cta-btn">Become a Premium Member</button>
      </section>
    </div>
  );
}
