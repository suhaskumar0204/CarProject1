// Login.js
import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom"; // Import Link
import { getUser, setLoggedInUser } from "../utils/AuthHelper";
import "./Auth.css"; // Use the common Auth.css

export default function Login() {
    const [phone, setPhone] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        setError(""); // Clear previous errors
        const user = getUser(phone);
        if (!user || user.password !== password) {
            setError("Invalid phone number or password.");
            return;
        }
        setLoggedInUser(phone);
        navigate("/cars"); // Redirect to cars page after successful login
    };

    return (
        <div className="auth-page">
            <h2>Login to Your Account</h2>
            <form onSubmit={handleLogin}>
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
                {error && <p className="error">{error}</p>}
                <button type="submit">Login</button>
            </form>
            <p>Don't have an account? <Link to="/register">Register here</Link></p>
        </div>
    );
}