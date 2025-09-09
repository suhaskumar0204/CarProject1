// src/components/Contact.js
import React, { useState } from "react";
import "./Contact.css";
// You might want to use icons from a library like react-icons
// import { FaMapMarkerAlt, FaEnvelope, FaPhone } from 'react-icons/fa';


export default function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: ""
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Here you would typically send the form data to a backend server
        console.log("Form submitted:", formData);
        alert("Thank you for your message! We will get back to you shortly.");
        // Clear form after submission
        setFormData({ name: "", email: "", message: "" });
    };

    return (
        <div className="contact-page">
            <h2>Get in Touch</h2>
            <div className="contact-container">
                <div className="contact-info">
                    <h3>📍 Our Address</h3>
                    <p>93Cars HQ, Innovation Tower, 123 Car Street,</p>
                    <p>Bengaluru, Karnataka 560001, India</p>

                    <h3>📧 Email Us</h3>
                    <p>support@93cars.com</p>
                    <p>info@93cars.com</p>

                    <h3>📞 Call Us</h3>
                    <p>+91 98765 43210 (Sales & Support)</p>
                    <p>+91 80123 45678 (General Inquiries)</p>
                </div>

                <div className="contact-form">
                    <h3>Send us a message</h3>
                    <form onSubmit={handleSubmit}>
                        <input
                            type="text"
                            name="name"
                            placeholder="Your Name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />
                        <input
                            type="email"
                            name="email"
                            placeholder="Your Email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                        <textarea
                            name="message"
                            placeholder="Your Message"
                            rows="6"
                            value={formData.message}
                            onChange={handleChange}
                            required
                        ></textarea>
                        <button type="submit">Send Message</button>
                    </form>
                </div>
            </div>
        </div>
    );
}