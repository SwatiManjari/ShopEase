import ProductList from "../components/ProductList";

function Products({ addToCart }) {
  return (
    <div>
      <h1>Our Products</h1>
      <p>Explore our collection.</p>
      <ProductList addToCart={addToCart} />
    </div>
  );
}

export default Products;
