import React from "react";
import { Link, useLocation } from "react-router-dom";
import "./Header.css"; // Import the CSS file

export default function Header() {
  const location = useLocation();
  const isLoginPage = location.pathname === "/";

  return (
    <nav className="header-nav">
      <h1 className="header-title">Music Hub</h1>
      <div className="header-links">
        {isLoginPage ? (
          <>
            <Link to="/">Login</Link>
            <Link to="/signup">Sign Up</Link>
            <Link to="/about">About</Link>
          </>
        ) : (
          <>
            <Link to="/profile">Home</Link>
            <Link to="/profile?filter=all">Filter</Link>
            <Link to="/profile?sort=age">Sort</Link>
          </>
        )}
      </div>
    </nav>
  );
}