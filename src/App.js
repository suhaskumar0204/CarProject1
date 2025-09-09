import React, { Suspense, lazy } from "react"; // Import Suspense and lazy
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Import Navbar, Footer, and Auth helpers directly as they are usually always present
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Login from "./components/Login";
import Register from "./components/Register";

import './index.css';

// --- Lazy Load Components ---
const Home = lazy(() => import("./components/Home"));
const Cars = lazy(() => import("./components/Cars"));
const About = lazy(() => import("./components/About"));
const Contact = lazy(() => import("./components/Contact"));
const Compare = lazy(() => import("./components/Compare"));
const Cart = lazy(() => import("./components/Cart"));

function App() {
  return (
    <Router>
      <Navbar />
      {/* Wrap your Routes in <Suspense> */}
      <Suspense fallback={
        <div style={{ textAlign: 'center', padding: '100px', fontSize: '20px', color: '#555', minHeight: 'calc(100vh - var(--navbar-height) - var(--footer-height))' }}>
          Loading page...
        </div>
      }>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cars" element={<Cars />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/compare" element={<Compare />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/cart" element={<Cart />} />
          {/* Placeholder Routes for Legal pages */}
          <Route path="/privacy" element={
              <div style={{ padding: '50px', textAlign: 'center', minHeight: 'calc(100vh - var(--navbar-height) - var(--footer-height))', fontFamily: "'Segoe UI', sans-serif", color: '#333' }}>
                  <h2>Privacy Policy</h2>
                  <p>Your privacy is important to us. This policy explains how we handle your data.</p>
                  <p>Full content for Privacy Policy will be provided here.</p>
              </div>
          } />
          <Route path="/terms" element={
              <div style={{ padding: '50px', textAlign: 'center', minHeight: 'calc(100vh - var(--navbar-height) - var(--footer-height))', fontFamily: "'Segoe UI', sans-serif", color: '#333' }}>
                  <h2>Terms of Service</h2>
                  <p>By using 93Cars, you agree to our terms and conditions.</p>
                  <p>Full content for Terms of Service will be provided here.</p>
              </div>
          } />
        </Routes>
      </Suspense>
      <Footer />
    </Router>
  );
}

export default App;