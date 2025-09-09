// Home.js
import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

export default function Home() {
    return (
        <div className="home-page">
            <section className="hero">
                <div className="hero-content">
                    <h1>Find Your Perfect Car</h1>
                    <p>Explore cars by brand, fuel type, body style, and more — all in one place. Your dream car is just a click away!</p>
                    <Link to="/cars" className="hero-btn">Browse Cars</Link>
                </div>
            </section>

            <section className="features">
                <div className="feature-card">
                    <h3>🔍 Easy Search</h3>
                    <p>Effortlessly find cars using smart filters for brand, fuel type, or body style.</p>
                </div>
                <div className="feature-card">
                    <h3>
                        ⚖️ <Link to="/compare" style={{ textDecoration: 'none', color: 'inherit' }}>Compare Cars</Link>
                    </h3>
                    <p>Make informed decisions by comparing specs, features, mileage, and prices side-by-side.</p>
                </div>
                <div className="feature-card">
                    <h3>📅 Book Test Drive</h3>
                    <p>Schedule a test drive with the nearest dealership instantly and experience your chosen car.</p>
                </div>
            </section>

        </div>
    );
}