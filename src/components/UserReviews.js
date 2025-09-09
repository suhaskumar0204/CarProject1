import React, { useState } from "react";
import "./UserReviews.css";

export default function UserReviews() {
    const [reviews, setReviews] = useState([
        {
            id: 1, // Add unique IDs for better key management
            name: "Rohit Sharma",
            rating: 5,
            comment: "Amazing car! Very smooth ride and great mileage. Highly recommend 93Cars for their detailed info!",
        },
        {
            id: 2,
            name: "Ananya Singh",
            rating: 4,
            comment: "Stylish design and comfortable interiors. A bit pricey but worth it for the features. Good comparison tool here!",
        },
        {
            id: 3,
            name: "Priya Das",
            rating: 5,
            comment: "Excellent service and quick delivery. The detailed reviews on 93Cars helped me a lot in choosing.",
        },
        {
            id: 4,
            name: "Karan Johar",
            rating: 3,
            comment: "Decent car, but I expected better fuel efficiency. The website is fantastic, very user-friendly.",
        },
    ]);

    const [formData, setFormData] = useState({
        name: "",
        rating: "",
        comment: "",
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!formData.name || !formData.rating || !formData.comment) {
            alert("Please fill in all fields before submitting your review.");
            return;
        }

        const newReview = {
            ...formData,
            id: reviews.length + 1, // Simple ID generation
            rating: parseInt(formData.rating), // Convert rating to number
        };

        setReviews([...reviews, newReview]);
        setFormData({ name: "", rating: "", comment: "" }); // Clear form
        alert("Thank you for your review! It has been submitted.");
    };

    return (
        <div className="reviews-section">
            <h2>🗣️ What Our Users Say</h2>

            <div className="reviews-list">
                {reviews.map((rev) => (
                    <div key={rev.id} className="review-card">
                        <h4>{rev.name}</h4>
                        <div className="stars">
                            {"⭐ ".repeat(rev.rating)} {rev.rating}/5
                        </div>
                        <p>"{rev.comment}"</p>
                    </div>
                ))}
            </div>

            <form onSubmit={handleSubmit} className="review-form">
                <h3>Share Your Experience</h3>
                <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                />
                <select name="rating" value={formData.rating} onChange={handleChange} required>
                    <option value="">Select Your Rating</option>
                    <option value="5">⭐ 5 - Excellent</option>
                    <option value="4">⭐ 4 - Very Good</option>
                    <option value="3">⭐ 3 - Average</option>
                    <option value="2">⭐ 2 - Below Average</option>
                    <option value="1">⭐ 1 - Poor</option>
                </select>
                <textarea
                    name="comment"
                    placeholder="Write your detailed review here..."
                    rows="4"
                    value={formData.comment}
                    onChange={handleChange}
                    required
                ></textarea>
                <button type="submit">Submit Review</button>
            </form>
        </div>
    );
}