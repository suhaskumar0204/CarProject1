import React, { useState } from "react";
import carData from "../data/cars.json";
import ImageZoom from "./ImageZoom";
import { getLoggedInUser } from "../utils/AuthHelper";
import "./Cars.css";
import UserReviews from "./UserReviews";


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
      alert("Please login to add to cart");
      return;
    }
    const existing = JSON.parse(localStorage.getItem("cart_" + phone)) || [];
    localStorage.setItem("cart_" + phone, JSON.stringify([...existing, car]));
    alert("Car added to cart");
  };

  return (
    <div className="cars-page">
      <h2>Search Cars</h2>
      <div className="filters">
        <input type="text" placeholder="🔍 Search by car name..." value={search} onChange={(e) => setSearch(e.target.value)} />
        <select value={brand} onChange={(e) => setBrand(e.target.value)}>
          <option value="">🚘 All Brands</option>
          <option>Maruti</option>
          <option>Hyundai</option>
          <option>Kia</option>
          <option>Mahindra</option>
          <option>Tata</option>
        </select>
        <select value={fuel} onChange={(e) => setFuel(e.target.value)}>
          <option value="">⛽ All Fuel Types</option>
          <option>Petrol</option>
          <option>Diesel</option>
        </select>
        <select value={body} onChange={(e) => setBody(e.target.value)}>
          <option value="">🚙 All Body Types</option>
          <option>Hatchback</option>
          <option>SUV</option>
          <option>Sedan</option>
        </select>
      </div>

      <div className="car-grid">
        {filtered.map((car) => (
          <div key={car.id} className="car-card">
            <ImageZoom src={car.image} alt={car.name} />
            <div className="car-details">
              <div className="car-title">{car.name}</div>
              <div className="badge">{car.fuel}</div>
              <div className="badge">{car.body}</div>
              <div className="badge">{car.engine}</div>
              <div className="car-price">₹{car.price.toLocaleString()}</div>
              <button className="add-to-cart" onClick={() => addToCart(car)}>Add to Favourites</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}