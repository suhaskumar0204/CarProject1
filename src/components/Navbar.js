import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

import { getUser, getLoggedInUser, logout } from "../utils/AuthHelper";

export default function Navbar() {
    const phone = getLoggedInUser();
    const user = phone ? getUser(phone) : null;

    return (
        <nav className="navbar">
            <div className="nav-container">
                <div className="nav-logo">
                    <Link to="/">93Cars</Link>
                </div>
                <div className="nav-links">
                    <Link to="/">Home</Link>
                    <Link to="/cars">Cars</Link>
                    <Link to="/about">About</Link>
                    <Link to="/contact">Contact</Link>
                    {user && <span className="user-greeting">Hi, {user.name.split(' ')[0]}!</span>} {/* Display only first name */}
                    {!phone ? (
                        <>
                            <Link to="/login">Login</Link>
                            <Link to="/register">Register</Link>
                        </>
                    ) : (
                        <>
                            <Link to="/cart">Cart</Link>
                            <Link to="/" onClick={() => { logout(); window.location.reload(); }}>Logout</Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
}