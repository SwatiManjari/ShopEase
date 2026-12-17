import { NavLink } from "react-router";

function Navbar() {
  return (
    <nav>
      <h1>ShopEase</h1>
      <NavLink to="/" className={({ isActive }) => (isActive ? "active" : "")}>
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
    </nav>
  );
}

export default Navbar;
