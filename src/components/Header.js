import React from "react";
import logo from "../assests/logo1.png"; // make sure "assets" is spelled right
import { Link } from "react-router-dom";
import "./Header.css";
import { FiSearch } from "react-icons/fi";

export const Header = () => {
  return (
    <nav className="header">
      {/* Logo */}
      <div className="logo">
        <img src={logo} alt="Financial Logo" />
        <span>Financial</span>
      </div>

      {/* Links */}
      <div className="nav-links" style={{ marginLeft: "20px", display: "flex", gap: "20px" }}>
        <Link to="/">Home</Link>
        <Link to="/stockList">Stocks</Link>
        <Link to="/watchlist">Watchlist</Link>
        <Link to="/news">News</Link>
      </div>

      <div className="search-bar" style={{ marginLeft: "auto", display: "flex", gap: "20px" }}>
        <FiSearch color="#6b7280" />
        <input
          type="text"
          placeholder="Search..."
        />
      </div>
    </nav>
  );
};

