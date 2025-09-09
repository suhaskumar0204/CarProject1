 import React from "react";
import "./About.css";

export default function About() {
    return (
        <div className="about-page">
            {/* Hero Banner */}
            <section className="about-hero">
                <div className="overlay">
                    <h1>About 93Cars</h1>
                    <p>Your trusted destination for discovering the best cars with detailed insights, reviews, and comparisons.</p>
                </div>
            </section>

            {/* Company Vision */}
            <section className="vision">
                <h2>Our Vision</h2>
                <p>
                    At 93Cars, we aim to simplify your car-buying journey by providing
                    accurate, up-to-date, and unbiased information about a wide
                    range of car brands and models.
                </p>
            </section>

            {/* Features Section */}
            <section className="features">
                <h2>Why Choose Us?</h2>
                <ul>
                    <li>Comprehensive details on every car brand</li>
                    <li>Latest car launches and industry updates</li>
                    <li>Easy-to-use filters for customized searches</li>
                    <li>User-friendly interface for smooth browsing</li>
                </ul>
            </section>

            {/* Team Section */}
            <section className="team">
                <h2>Meet Our Team</h2>
                <p>
                    We are a passionate group of car enthusiasts and tech innovators
                    dedicated to helping you make informed decisions.
                </p>
            </section>
        </div>
    );
}
