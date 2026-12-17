import { useParams } from "react-router";
import products from "../data/products";

function ProductDetails({ addToCart }) {
  const { id } = useParams();
  const numId = Number(id);

  const product = products.find((item) => item.id === numId);

  if (!product) {
    return <h1>Product Not Found!</h1>;
  }
  return (
    <div>
      <h1>{product.name}</h1>
      <img src={product.image} />
      <p>{product.price}</p>
      <p>{product.category}</p>
      <button onClick={() => addToCart(product)}>Add to Cart</button>
    </div>
  );
}

export default ProductDetails;
