// src/components/Cars.js
import React, { useState } from "react";
import carData from "../data/cars.json";
import { getLoggedInUser } from "../utils/AuthHelper";
import "./Cars.css";

export default function Cars() {
    const [search, setSearch] = useState("");
    const [brand, setBrand] = useState("");
    const [fuel, setFuel] = useState("");
    const [body, setBody] = useState("");

    const filtered = carData.filter((car) => {
        return (
            car.name.toLowerCase().includes(search.toLowerCase()) &&
            (brand === "" || car.brand === brand) &&
            (fuel === "" || car.fuel === fuel) &&
            (body === "" || car.body === body)
        );
    });

    const addToCart = (car) => {
        const phone = getLoggedInUser();
        if (!phone) {
            alert("Please login to add to cart.");
            return;
        }
        try {
            const existingCart = JSON.parse(localStorage.getItem("cart_" + phone)) || [];
            const isAlreadyInCart = existingCart.some(item => item.id === car.id);
            if (isAlreadyInCart) {
                alert(`${car.name} is already in your cart!`);
                return;
            }
            localStorage.setItem("cart_" + phone, JSON.stringify([...existingCart, car]));
            alert(`${car.name} added to cart successfully!`);
        } catch (error) {
            console.error("Error adding to cart:", error);
            alert("Could not add car to cart. Please try again.");
        }
    };

    const uniqueBrands = [...new Set(carData.map(car => car.brand))];
    const uniqueFuelTypes = [...new Set(carData.map(car => car.fuel))];
    const uniqueBodyTypes = [...new Set(carData.map(car => car.body))];

    return (
        <div className="cars-page">
            <h2>Explore Our Cars</h2>
            <div className="filters">
                <input
                    type="text"
                    placeholder="Search by car name..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
                <select value={brand} onChange={(e) => setBrand(e.target.value)}>
                    <option value="">All Brands</option>
                    {uniqueBrands.map(b => <option key={b} value={b}>{b}</option>)}
                </select>
                <select value={fuel} onChange={(e) => setFuel(e.target.value)}>
                    <option value="">All Fuel Types</option>
                    {uniqueFuelTypes.map(f => <option key={f} value={f}>{f}</option>)}
                </select>
                <select value={body} onChange={(e) => setBody(e.target.value)}>
                    <option value="">All Body Types</option>
                    {uniqueBodyTypes.map(b => <option key={b} value={b}>{b}</option>)}
                </select>
            </div>

            <div className="car-grid">
                {filtered.length > 0 ? (
                    filtered.map((car) => (
                        <div key={car.id} className="car-card">
                            <img src={car.image} alt={car.name} className="car-image" />
                            <div className="car-details">
                                <h3 className="car-title">{car.name}</h3>
                                <div className="badges">
                                    <span className="badge">{car.fuel}</span>
                                    <span className="badge">{car.body}</span>
                                    <span className="badge">{car.engine}</span>
                                </div>
                                <div className="car-price">₹{car.price.toLocaleString()}</div>
                                <button className="add-to-cart" onClick={() => addToCart(car)}>Favourites</button>
                            </div>
                        </div>
                    ))
                ) : (
                    <p className="no-results">No cars found. Try different filters.</p>
                )}
            </div>
        </div>
    );
}
