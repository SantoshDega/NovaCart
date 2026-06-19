import { NavLink } from "react-router-dom";
import { BsCart3, BsSearch } from "react-icons/bs";
import { useSelector } from "react-redux";
import { useState } from "react";

export default function Navbar({ setShowCart }) {
  const cartItems = useSelector((state) => state.cart.items);

  const totalItems = cartItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const [showSearch, setShowSearch] = useState(false);

  return (
    <nav className="navbar navbar-expand-lg bg-white border-bottom py-3">
      <div className="container">

        {/* Logo */}
        <NavLink
          to="/"
          className="navbar-brand fw-bold"
          style={{ fontSize: "2rem" }}
        >
          NovaCart
        </NavLink>

        {/* Mobile Menu */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div
          className="collapse navbar-collapse"
          id="navbarNav"
        >

          {/* Left Menu */}
          <ul className="navbar-nav ms-4">

            <li className="nav-item">
              <NavLink className="nav-link" to="/">
                Shop
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link" to="/about">
                About
              </NavLink>
            </li>

          </ul>

          {/* Right Side */}
          <div className="ms-auto d-flex align-items-center gap-2">

            {/* Search */}
            <div className="d-flex align-items-center">

              {showSearch && (
                <input
                  type="text"
                  className="form-control me-2"
                  placeholder="Search products..."
                  style={{ width: "220px" }}
                />
              )}

              <button
                className="btn btn-outline-secondary"
                onClick={() =>
                  setShowSearch(!showSearch)
                }
              >
                <BsSearch />
              </button>

            </div>

            {/* Categories */}
            <select
              className="form-select"
              style={{ width: "220px" }}
            >
              <option>All Categories</option>
              <option>Beauty</option>
              <option>Electronics</option>
              <option>Fashion</option>
              <option>Home</option>
              <option>Outdoor</option>
              <option>Sports</option>
            </select>

            {/* Login */}
            <NavLink
              to="/login"
              className="btn btn-outline-dark"
            >
              Login
            </NavLink>

            {/* Register */}
            <NavLink
              to="/register"
              className="btn btn-dark"
            >
              Register
            </NavLink>

            {/* Cart */}
            <button
              type="button"
              className="btn btn-dark position-relative"
              onClick={() => setShowCart(true)}
            >
              <BsCart3 size={20} />

              {totalItems > 0 && (
                <span
                  className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
                >
                  {totalItems}
                </span>
              )}
            </button>

          </div>

        </div>

      </div>
    </nav>
  );
}