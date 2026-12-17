import { Routes, Route } from "react-router";
import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home.jsx";
import Products from "./pages/Products.jsx";
import Cart from "./pages/Cart.jsx";
import ProductDetails from "./pages/ProductDetails";
import Categories from "./pages/Categories";
import Favourites from "./pages/Favourites.jsx";
import Checkout from "./pages/Checkout.jsx";
import OrderSuccess from "./pages/OrderSuccess.jsx";
import { useState } from "react";

function App() {
  const [cart, setCart] = useState([]);
  const [favourites, setFavourites] = useState([]);
  function addToCart(product) {
    setCart([...cart, product]);
  }
  function addToFavourites(product) {
    const alreadyExists = favourites.some((item) => item.id === product.id);
    if (!alreadyExists) {
      setFavourites([...favourites, product]);
    }
  }
  function removeFromFavourites(productId) {
    setFavourites(favourites.filter((item) => item.id !== productId));
  }
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/products"
          element={
            <Products addToCart={addToCart} addToFavourites={addToFavourites} />
          }
        />
        <Route path="/cart" element={<Cart cart={cart} />} />
        <Route
          path="/products/:id"
          element={<ProductDetails addToCart={addToCart} />}
        />
        <Route path="/categories" element={<Categories />} />
        <Route
          path="/favourites"
          element={
            <Favourites
              favourites={favourites}
              removeFromFavourites={removeFromFavourites}
            />
          }
        />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/orderSuccess" element={<OrderSuccess />} />
      </Routes>
    </div>
  );
}

export default App;
