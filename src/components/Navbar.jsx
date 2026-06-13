import { NavLink } from "react-router-dom";
import { BsCart3, BsSearch } from "react-icons/bs";
import { useSelector } from "react-redux";
export default function Navbar() {
  const cartItems = useSelector((state) => state.cart.items);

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

        {/* Mobile Button */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">

          {/* Left Menu */}
          <ul className="navbar-nav ms-4">

            <li className="nav-item">
              <NavLink className="nav-link" to="/shop">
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
            <button
              className="btn btn-outline-secondary"
              style={{ width: "45px" }}
            >
              <BsSearch />
            </button>

            {/* Categories */}
            <select
              className="form-select"
              style={{ width: "220px" }}
            >
              <option>All categories</option>
              <option>Beauty</option>
              <option>Electronics</option>
              <option>Fashion</option>
              <option>Home</option>
              <option>Outdoor</option>
              <option>Sports</option>
            </select>

            <NavLink
              to="/login"
              className="btn btn-outline-dark"
            >
              Login
            </NavLink>

            <NavLink
              to="/register"
              className="btn btn-dark"
            >
              Register
            </NavLink>

            <NavLink
              to="/cart"
              className="btn btn-dark position-relative"
            >
              <BsCart3 />

              <span
                className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
              >
                {cartItems.reduce((sum, item) => sum + item.quantity, 0)}
              </span>

            </NavLink>

          </div>

        </div>

      </div>
    </nav>
  );
}