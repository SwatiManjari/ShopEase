import ProductList from "../components/ProductList";

function Products({ addToCart, addToFavourites }) {
  return (
    <div className="products-page">
      <h1 className="products-title">Our Products</h1>
      <p className="products-description">Explore our collection.</p>
      <ProductList addToCart={addToCart} addToFavourites={addToFavourites} />
    </div>
  );
}

export default Products;
