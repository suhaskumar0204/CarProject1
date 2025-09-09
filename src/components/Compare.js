// Compare.js
import React, { useState, useEffect } from "react";
import "./Compare.css";

// Assuming carData is comprehensive and comes from cars.json
// For comparison, let's use a simpler, hardcoded dataset for demonstration if cars.json isn't suitable for all comparison features.
// If cars.json has all these, prefer using that.
const carDataForCompare = [
    { id: 1, name: "Maruti Swift", mileage: "22 kmpl", price: "₹6.5L", fuel: "Petrol", engine: "1.2L Petrol", transmission: "Manual/AMT" },
    { id: 2, name: "Hyundai i20", mileage: "21 kmpl", price: "₹7.2L", fuel: "Petrol", engine: "1.2L Petrol", transmission: "Manual/IVT" },
    { id: 3, name: "Tata Nexon", mileage: "17 kmpl", price: "₹8.5L", fuel: "Diesel", engine: "1.5L Diesel", transmission: "Manual/AMT" },
    { id: 4, name: "Kia Seltos", mileage: "20 kmpl", price: "₹10.0L", fuel: "Petrol", engine: "1.5L Petrol", transmission: "Manual/IVT" },
    { id: 5, name: "Mahindra XUV700", mileage: "15 kmpl", price: "₹14.0L", fuel: "Diesel", engine: "2.2L Diesel", transmission: "Manual/Auto" },
    { id: 6, name: "Honda City", mileage: "18 kmpl", price: "₹11.5L", fuel: "Petrol", engine: "1.5L Petrol", transmission: "Manual/CVT" }
];


export default function Compare() {
    const [selectedCarIds, setSelectedCarIds] = useState([]); // Store IDs for comparison

    const handleChange = (e) => {
        const carId = parseInt(e.target.value); // Ensure ID is a number
        if (selectedCarIds.includes(carId)) {
            setSelectedCarIds(selectedCarIds.filter((id) => id !== carId));
        } else if (selectedCarIds.length < 3) { // Allow up to 3 cars for comparison
            setSelectedCarIds([...selectedCarIds, carId]);
        } else {
            alert("You can select a maximum of 3 cars for comparison.");
        }
    };

    const comparedCars = carDataForCompare.filter((car) => selectedCarIds.includes(car.id));

    return (
        <div className="compare-container">
            <h1>Compare Cars</h1>
            <p>Select up to 3 cars from the list below to compare their specifications side-by-side.</p>

            <div className="car-select">
                {carDataForCompare.map((car) => (
                    <label
                        key={car.id}
                        className={selectedCarIds.includes(car.id) ? "selected" : ""}
                    >
                        <input
                            type="checkbox"
                            value={car.id}
                            checked={selectedCarIds.includes(car.id)}
                            onChange={handleChange}
                            disabled={selectedCarIds.length >= 3 && !selectedCarIds.includes(car.id)}
                            aria-label={`Select ${car.name} for comparison`}
                        />
                        <span>{car.name}</span>
                    </label>
                ))}
            </div>

            {comparedCars.length > 0 ? (
                <table className="compare-table">
                    <thead>
                        <tr>
                            <th>Feature</th>
                            {comparedCars.map((car) => (
                                <th key={car.id}>{car.name}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>Price</td>
                            {comparedCars.map((car) => (
                                <td key={car.id + "price"} data-label="Price">{car.price}</td>
                            ))}
                        </tr>
                        <tr>
                            <td>Mileage</td>
                            {comparedCars.map((car) => (
                                <td key={car.id + "mileage"} data-label="Mileage">{car.mileage}</td>
                            ))}
                        </tr>
                        <tr>
                            <td>Fuel Type</td>
                            {comparedCars.map((car) => (
                                <td key={car.id + "fuel"} data-label="Fuel Type">{car.fuel}</td>
                            ))}
                        </tr>
                        <tr>
                            <td>Engine</td>
                            {comparedCars.map((car) => (
                                <td key={car.id + "engine"} data-label="Engine">{car.engine}</td>
                            ))}
                        </tr>
                        <tr>
                            <td>Transmission</td>
                            {comparedCars.map((car) => (
                                <td key={car.id + "transmission"} data-label="Transmission">{car.transmission}</td>
                            ))}
                        </tr>
                        {/* Add more features as needed from your carData */}
                        {/* Example: */}
                        {/* <tr>
                            <td>Seating Capacity</td>
                            {comparedCars.map((car) => (
                                <td key={car.id + "seating"} data-label="Seating Capacity">{car.seatingCapacity}</td>
                            ))}
                        </tr> */}
                    </tbody>
                </table>
            ) : (
                <p className="no-cars-selected">Please select cars to see the comparison table.</p>
            )}
        </div>
    );
}