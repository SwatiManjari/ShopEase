import { Link } from "react-router";

function ProductCard({ product, addToCart, addToFavourites }) {
  return (
    <div className="product-card">
      <Link to={`/products/${product.id}`} className="product-name">
        <h1>{product.name}</h1>
      </Link>
      <p>{product.price}</p>
      <p>{product.category}</p>
      <img src={product.image} />
      <button onClick={() => addToCart(product)}>Add To Cart</button>
      <button onClick={() => addToFavourites(product)}>
        Add to Favourites
      </button>
    </div>
  );
}

export default ProductCard;
