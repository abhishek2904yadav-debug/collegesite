import { Link } from "react-router-dom";
import React from "react";
import "./Home.css";

export default function Home() {
  return (
    <div className="home-container">
      {/* Hero Section */}
      <div className="hero">
        <h1 className="hero-title">We Ensure better education for a better world</h1>
        <p className="hero-subtitle">Our cutting-edge curriculum is designed to empower students with the knowledge, skills, and experiences needed to excel in the dynamic field of education</p>
        <button className="hero-btn">Explore More →</button>
      </div>
    </div>
  );
}
