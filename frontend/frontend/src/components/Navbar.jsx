import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./Navbar.css";
import { FaBell, FaBars, FaTimes } from "react-icons/fa";
import logo from "../assets/image/logo.png";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation(); // get current route

  // Smooth scroll to section and close mobile menu
  const handleLinkClick = (id) => {
    // If not on home page, navigate first
    if (location.pathname !== "/") {
      navigate("/"); // go to home page
      setTimeout(() => {
        const section = document.getElementById(id);
        if (section) {
          section.scrollIntoView({ behavior: "smooth" });
        }
      }, 100); // small delay to allow Home page to render
    } else {
      const section = document.getElementById(id);
      if (section) {
        section.scrollIntoView({ behavior: "smooth" });
      }
    }

    setMenuOpen(false); // close mobile menu
  };

  return (
    <>
      {/* Fixed Navbar */}
      <header className="navbar">
        {/* Logo */}
        <div className="navbar-logo">
          <img src={logo} alt="PressEase Logo" />
        </div>

        {/* Navigation Links */}
        <nav className={`navbar-links ${menuOpen ? "active" : ""}`}>
          <a onClick={() => handleLinkClick("home")}>Home</a>
          <a onClick={() => handleLinkClick("services")}>Services</a>
          <a onClick={() => handleLinkClick("pricing")}>Pricing</a>
          <a onClick={() => handleLinkClick("contact")}>Contact</a>
        </nav>

        {/* Right Section */}
        <div className="navbar-actions">
          <FaBell className="bell-icon" />
          <button className="login-btn" onClick={() => navigate("/login")}>
            Login
          </button>

          {/* Mobile Menu Icon */}
          <div className="menu-icon" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <FaTimes /> : <FaBars />}
          </div>
        </div>
      </header>

      {/* Spacer to prevent content jump */}
      <div className="navbar-spacer"></div>
    </>
  );
}

export default Navbar;
