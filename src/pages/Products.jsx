import ProductList from "../components/ProductList";

function Products({ addToCart, addToFavourites }) {
  return (
    <div>
      <h1>Our Products</h1>
      <p>Explore our collection.</p>
      <ProductList addToCart={addToCart} addToFavourites={addToFavourites} />
    </div>
  );
}

export default Products;
