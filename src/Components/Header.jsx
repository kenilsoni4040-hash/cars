import React from "react";
import { Link } from "react-router-dom";

function Header() {
  return (
    <header>
      <h2 className="logo">CAR WORLD</h2>

      <nav>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </nav>
    </header>
  );
}

export default Header;