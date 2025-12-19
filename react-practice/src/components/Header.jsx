import React from "react";
import ReactLogo from "../assets/Logo.png";
import { Link } from "react-router-dom";
import "./Header.css";

function Header({cart}) {
  return (
    <header className="header">
      <div className="logo">
        <img src={ReactLogo} alt="React Logo" />
        <span>SwipeLend</span>
      </div>

      <nav className="nav">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/product">Products</Link>
        <Link to="/cart" className="cart-btn">
  Cart <span className="cart-count">{cart.length}</span>
</Link>
        <Link to="/signup" className="btn">Sign Up</Link>
        <Link to="/signin" className="btn-outline">Sign In</Link>
        
        
      </nav>
    </header>
  );
}

export default Header;
