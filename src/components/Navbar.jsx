import React, { useState } from "react";
import { Link } from "react-router-dom";

function Navbar({ darkMode, toggleDarkMode, handleSearch }) {
  const [searchTerm, setSearchTerm] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault(); // prevent page reload
    handleSearch(searchTerm); // send search term to TextForm
    setSearchTerm(""); // optionally clear input
  };

  return (
    <nav className={`navbar navbar-expand-lg ${darkMode ? "navbar-dark bg-dark" : "navbar-light bg-light"}`}>
      <div className="container-fluid">
        <Link className="navbar-brand fw-bold" to="/">TextUtils</Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="nav-link active" to="/">Home</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/about">About</Link>
            </li>
          </ul>

          {/* Dark Mode Switch */}
          <div className="form-check form-switch mx-3">
            <input
              className="form-check-input"
              type="checkbox"
              onChange={toggleDarkMode}
              checked={darkMode}
            />
            <label className="form-check-label text-nowrap">
              {darkMode ? "Dark Mode" : "Light Mode"}
            </label>
          </div>

          {/* Search Box */}
          <form className="d-flex" role="search" onSubmit={handleSubmit}>
            <input
              className="form-control me-2"
              type="search"
              placeholder="Search in text..."
              aria-label="Search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button className="btn btn-outline-primary" type="submit">
              Search
            </button>
          </form>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
