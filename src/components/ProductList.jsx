import products from "../data/products";
import ProductCard from "./ProductCard";

function ProductList({ addToCart, addToFavourites }) {
  const ProductList1 = products.map((product) => {
    return (
      <ProductCard
        key={product.id}
        product={product}
        addToCart={addToCart}
        addToFavourites={addToFavourites}
      />
    );
  });
  return <div className="products-grid">{ProductList1}</div>;
}

export default ProductList;
