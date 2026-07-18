import { useState } from "react";
import logo from "../assets/logo.png";
import "../App.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">

      <div className="logo-area">
        <img src={logo} alt="SRS Builders" />

        <div className="company-name">
          <h2>SRS Builders</h2>
          <span>Name of Trust</span>
        </div>
      </div>

      <button
        className="menu-btn"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      <nav className={menuOpen ? "nav-links active" : "nav-links"}>

        <a href="#" onClick={closeMenu}>Home</a>
        <a href="#" onClick={closeMenu}>Industrial Plots</a>
        <a href="#" onClick={closeMenu}>Factories</a>
        <a href="#" onClick={closeMenu}>Projects</a>
        <a href="#" onClick={closeMenu}>About</a>
        <a href="#" onClick={closeMenu}>Contact</a>

      </nav>

      <div className="right-side">

        <a href="tel:+918010435435" className="phone">
          📞 +91 8010435435
        </a>

        <a
          href="https://wa.me/918010435435"
          target="_blank"
          rel="noreferrer"
          className="chat-btn"
        >
          💬 Chat
        </a>

        <button>Enquiry</button>

      </div>

    </header>
  );
}

export default Navbar;