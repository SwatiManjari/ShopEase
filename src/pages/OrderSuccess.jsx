import { useNavigate } from "react-router";

function OrderSuccess() {
  const navigate = useNavigate();
  return (
    <div>
      <h1>Order Placed Successfully</h1>
      <p>Thank you for shopping with ShopEase.</p>
      <button onClick={() => navigate("/products")}>Continue Shopping</button>
    </div>
  );
}

export default OrderSuccess;
