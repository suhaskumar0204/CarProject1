// src/components/Footer.js
import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

export default function Footer() {
    return (
        <footer className="footer">
            <div className="footer-container">
                <div className="footer-column">
                    <h3>🚗 93Cars</h3>
                    <p>Your trusted partner in finding the perfect car.</p>
                    <p>We connect you with the best vehicles and deals.</p>
                </div>
                <div className="footer-column">
                    <h4>Quick Links</h4>
                    <ul>
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/cars">Cars</Link></li>
                        <li><Link to="/about">About Us</Link></li> {/* Changed to About Us */}
                        <li><Link to="/contact">Contact Us</Link></li> {/* Changed to Contact Us */}
                        <li><Link to="/compare">Compare</Link></li> {/* Added Compare link */}
                    </ul>
                </div>
                <div className="footer-column">
                    <h4>Connect With Us</h4>
                    <p>📧 info@93cars.com</p>
                    <p>📞 +91 98765 43210</p>
                    {/* Add social media links here */}
                    <div className="social-links">
                        {/* Example: <a href="#"><img src="/path/to/facebook-icon.png" alt="Facebook"/></a> */}
                    </div>
                </div>
                <div className="footer-column">
                    <h4>Legal</h4>
                    <ul>
                        <li><Link to="/privacy">Privacy Policy</Link></li>
                        <li><Link to="/terms">Terms of Service</Link></li>
                    </ul>
                </div>
            </div>
            <div className="footer-bottom">
                <p>&copy; {new Date().getFullYear()} 93Cars. All rights reserved.</p>
                <p>Designed with ❤️ in India</p>
            </div>
        </footer>
    );
}