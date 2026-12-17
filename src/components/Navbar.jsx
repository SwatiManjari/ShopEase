import { NavLink } from "react-router";

function Navbar() {
  return (
    <nav className="navbar">
      <h1 className="navbar-logo">ShopEase</h1>

      <div className="navbar-links">
        <NavLink
          to="/"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          Home
        </NavLink>

        <NavLink
          to="/products"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          Products
        </NavLink>

        <NavLink
          to="/cart"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          Cart
        </NavLink>

        <NavLink
          to="/categories"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          Categories
        </NavLink>

        <NavLink
          to="/favourites"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          Favourites
        </NavLink>

        <NavLink
          to="/checkout"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          Checkout
        </NavLink>
      </div>
    </nav>
  );
}

export default Navbar;
