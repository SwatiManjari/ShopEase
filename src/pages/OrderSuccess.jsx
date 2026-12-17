import { useNavigate } from "react-router";

function OrderSuccess() {
  const navigate = useNavigate();
  return (
    <div className="order-success">
      <h1 className="order-success-title">Order Placed Successfully</h1>
      <p className="order-success-description">
        Thank you for shopping with ShopEase.
      </p>
      <button
        onClick={() => navigate("/products")}
        className="continue-shopping-btn"
      >
        Continue Shopping
      </button>
    </div>
  );
}

export default OrderSuccess;
