// Register.js
import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom"; // Import Link
import { getUser, saveUser } from "../utils/AuthHelper";
import "./Auth.css"; // Use the common Auth.css

export default function Register() {
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleRegister = (e) => {
        e.preventDefault();
        setError(""); // Clear previous errors

        if (password !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }
        if (!/^\d{10}$/.test(phone)) {
            setError("Please enter a valid 10-digit phone number.");
            return;
        }
        if (getUser(phone)) {
            setError("An account with this phone number already exists.");
            return;
        }

        saveUser({ name, phone, password });
        alert("Registration successful! Please log in.");
        navigate("/login"); // Redirect to login page after successful registration
    };

    return (
        <div className="auth-page">
            <h2>Create Your Account</h2>
            <form onSubmit={handleRegister}>
                <input
                    type="text"
                    placeholder="Full Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    aria-label="Full Name"
                />
                <input
                    type="tel"
                    placeholder="Phone Number (e.g., 9876543210)"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                    aria-label="Phone Number"
                />
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    aria-label="Password"
                />
                <input
                    type="password"
                    placeholder="Confirm Password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                    aria-label="Confirm Password"
                />
                {error && <p className="error">{error}</p>}
                <button type="submit">Register</button>
            </form>
            <p>Already have an account? <Link to="/login">Login here</Link></p>
        </div>
    );
}