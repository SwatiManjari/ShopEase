function ProductCard({ product }) {
  return (
    <div>
      <h1>{product.name}</h1>
      <p>{product.price}</p>
      <p>{product.category}</p>
      <img src={product.image} />
    </div>
  );
}

export default ProductCard;
