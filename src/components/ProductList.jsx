import products from "../data/products";
import ProductCard from "./ProductCard";

function ProductList({ addToCart }) {
  const ProductList1 = products.map((product) => {
    return (
      <ProductCard key={product.id} product={product} addToCart={addToCart} />
    );
  });
  return <div>{ProductList1}</div>;
}

export default ProductList;
