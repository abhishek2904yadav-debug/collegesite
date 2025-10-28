import React from "react";
import { Link, NavLink } from "react-router-dom";
import "./Header.css"; // same CSS use karna hai
import logo from "../../assets/logo.png";

export default function Header() {
  return (
    <header className="header">
      <nav className="navbar">
        
     <img src={logo} className="logo" alt="" />

        {/* Navigation Links */}
        <ul className="menu-list">
          <li><Link to="/" className="menu-link">Home</Link></li>
          <li><Link to="/program" className="menu-link">Program</Link></li>
          <li><Link to="/Aboutus" className="menu-link">Aboutus</Link></li>
          <li><Link to="/Campus" className="menu-link">Campus</Link></li>
          <li><Link to="/Testimonials" className="menu-link">Testimonials</Link></li>
          <li><Link to="/contact" className="menu-link">Contact</Link></li>
          <li><Link to="/started" className="menu-link">Guidence</Link></li>

        </ul>

        {/* Buttons */}
        <div className="auth-buttons">
          <Link to="#" className="login-btn">Log in</Link>
          <Link to="#" className="signup-btn">Get started</Link>
        </div>
      </nav>
    </header>
  );
}
