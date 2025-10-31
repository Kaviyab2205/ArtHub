import React from 'react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer mt-5 pt-4 pb-2">
      <div className="container">
        <div className="row text-center text-md-start">
          <div className="col-md-4 mb-4">
            <h5 className="footer-title">About ArtisanHub</h5>
            <p className="footer-text">
              We bring you the best handmade crafts and art directly from artisans across the country.
            </p>
          </div>

          <div className="col-md-4 mb-4">
            <h5 className="footer-title">Quick Links</h5>
            <ul className="list-unstyled footer-links">
              <li><a href="#" className="footer-link">Home</a></li>
              <li><a href="login.js" className="footer-link">Login</a></li>
              <li><a href="signup.js" className="footer-link">Signup</a></li>
              <li><a href="cart.js" className="footer-link">Cart</a></li>
            </ul>
          </div>

          <div className="col-md-4 mb-4">
            <h5 className="footer-title">Contact Us</h5>
            <p className="footer-text">Email: <a href="mailto:support@artisanhub.com" className="footer-link">support@artisanhub.com</a></p>
            <p className="footer-text">Phone: +91 98765 43210</p>
            <div className="social-icons mt-3">
              <a href="#" className="social-icon facebook"><i className="fab fa-facebook-f"></i></a>
              <a href="#" className="social-icon instagram"><i className="fab fa-instagram"></i></a>
              <a href="#" className="social-icon twitter"><i className="fab fa-twitter"></i></a>
            </div>
          </div>
        </div>

        <hr className="footer-divider" />
        <p className="text-center footer-copy">&copy; 2025 <span>ArtisanHub</span>. All rights reserved.</p>
      </div>
    </footer>
  );
}
