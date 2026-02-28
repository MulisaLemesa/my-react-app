import React from "react";
import { Link } from "react-router-dom";
function Navbar() {
  return (
    <nav
      className="Navbar"
      style={{
        display: "flex",
        gap: "20px",
        padding: "10px",
        background: "#f0f0f0",
      }}
    >
      <div className="Navbar-logo" style={{ fontWeight: "bold" }}>
        Ormia
      </div>
      <ul
        className="Navbar-menu"
        style={{ display: "flex", listStyle: "none", gap: "15px" }}
      >
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/About">About</Link>
        </li>
        <li>
          <Link to="/Contact">Contact</Link>
        </li>
      </ul>
    </nav>
  );
}
export default Navbar;
