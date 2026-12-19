import products from "../data/products";
import ProductCard from "./ProductCard";

function ProductList({ addToCart, addToFavourites, searchTerm }) {
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()),
  );
  const ProductList1 = filteredProducts.map((product) => {
    return (
      <ProductCard
        key={product.id}
        product={product}
        addToCart={addToCart}
        addToFavourites={addToFavourites}
      />
    );
  });
  if (filteredProducts.length === 0) {
    return <p className="no-products">No products found.</p>;
  }

  return <div className="products-grid">{ProductList1}</div>;
}

export default ProductList;
