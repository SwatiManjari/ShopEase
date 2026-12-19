import ProductList from "../components/ProductList";
import { useState } from "react";

function Products({ addToCart, addToFavourites }) {
  const [searchTerm, setSearchTerm] = useState("");
  return (
    <div className="products-page">
      <h1 className="products-title">Our Products</h1>
      <p className="products-description">Explore our collection.</p>
      <input
        type="text"
        className="product-search"
        placeholder="Search products..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <ProductList
        addToCart={addToCart}
        addToFavourites={addToFavourites}
        searchTerm={searchTerm}
      />
    </div>
  );
}

export default Products;
