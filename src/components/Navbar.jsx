import { useState } from "react";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand">TEMPFLIX</div>
        <button
          className={`hamburger ${isOpen ? "active" : ""}`}
          onClick={() => setIsOpen(!isOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
        {isOpen && (
          <ul className="navbar-menu">
            <li><a href="#home">Home</a></li>
            <li><a href="#popular">Popular</a></li>
            <li><a href="#trending">Trending</a></li>
            <li><a href="#favorites">Favorites</a></li>
          </ul>
        )}
      </div>
    </nav>
  );
}
