import { Link } from "react-router";

function ProductCard({ product, addToCart }) {
  return (
    <div className="product-card">
      <Link to={`/products/${product.id}`}>
        <h1>{product.name}</h1>
      </Link>
      <p>{product.price}</p>
      <p>{product.category}</p>
      <img src={product.image} />
      <button onClick={() => addToCart(product)}>Add To Cart</button>
    </div>
  );
}

export default ProductCard;
