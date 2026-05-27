import { useState } from "react";
import "./navbar.css";

const Navbar = () => {

  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
    
      <nav className="navbar">

        <h1 className="logo">CRED</h1>

        <div
          className={`hamburger ${menuOpen ? "active" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
          <span></span>
        </div>

      </nav>

      <div className={`menu ${menuOpen ? "show" : ""}`}>

        
  <div
    className="close-btn"
    onClick={() => setMenuOpen(false)}
  >
    ✕
  </div>

  <a href="#" onClick={() => setMenuOpen(false)}>
    Home
  </a>

  <a href="#" onClick={() => setMenuOpen(false)}>
    Features
  </a>

  <a href="#" onClick={() => setMenuOpen(false)}>
    About
  </a>

  <a href="#" onClick={() => setMenuOpen(false)}>
    Security
  </a>

  <a href="#" onClick={() => setMenuOpen(false)}>
    Contact
  </a>


      </div>

    </>
  );
};

export default Navbar;