// src/components/Navbar.js
import React from "react";
import { Link, useLocation } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const location = useLocation();

  const getPageTitle = () => {
    switch (location.pathname) {
      case "/":
        return "Stocks";
      case "/news":
        return "News";
      case "/countries":
        return "Countries";
      default:
        return "";
    }
  };

  return (
    <nav className="navbar">
      <div>
        <h3 className="logo">Finance Dashboard</h3>
        <p className="page-title">{getPageTitle()}</p>
      </div>
      <div className="nav-links">
        <Link to="/">Stocks</Link>
        <Link to="/news">News</Link>
        <Link to="/countries">Countries</Link>
      </div>
    </nav>
  );
}

export default Navbar;
