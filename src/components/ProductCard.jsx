function ProductCard({ product, addToCart }) {
  return (
    <div className="product-card">
      <h1>{product.name}</h1>
      <p>{product.price}</p>
      <p>{product.category}</p>
      <img src={product.image} />
      <button onClick={() => addToCart(product)}>Add To Cart</button>
    </div>
  );
}

export default ProductCard;
