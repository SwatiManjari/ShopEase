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
    <div className="product-details-page">
      <div className="product-details-card">
        <img src={product.image} alt={product.name} />

        <div className="product-details-info">
          <h1>{product.name}</h1>
          <p className="details-price">₹{product.price}</p>
          <p className="details-category">{product.category}</p>

          <button onClick={() => addToCart(product)}>Add to Cart</button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
