import React from "react";
import "./ImageZoom.css";

export default function ImageZoom({ src, alt }) {
    return (
        <div className="zoom-image-container">
            <img src={src} alt={alt || "Car Image"} loading="lazy" /> {/* Added loading="lazy" for optimization */}
        </div>
    );
}