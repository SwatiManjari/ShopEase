function Cart({ cart, increaseQuantity, decreaseQuantity, removeFromCart }) {
  if (cart.length === 0) {
    return (
      <div className="empty-cart">
        <h1>Your Cart is Empty!</h1>
      </div>
    );
  }

  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);

  const grandTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  return (
    <div className="cart-list">
      <h1>Your Shopping Cart</h1>

      <div className="cart-products">
        {cart.map((item) => (
          <div className="cart-item" key={item.id}>
            <img src={item.image} alt={item.name} />

            <div className="cart-item-info">
              <h2>{item.name}</h2>
              <p className="cart-category">{item.category}</p>
              <p className="cart-price">₹{item.price}</p>
            </div>

            <div className="quantity-controls">
              <button onClick={() => decreaseQuantity(item.id)}>-</button>
              <span>{item.quantity}</span>
              <button onClick={() => increaseQuantity(item.id)}>+</button>
            </div>

            <p className="item-subtotal">₹{item.price * item.quantity}</p>
            <button
              className="remove-cart-btn"
              onClick={() => removeFromCart(item.id)}
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <h2>Order Summary</h2>

        <div className="summary-row">
          <span>Total Items</span>
          <span>{totalItems}</span>
        </div>

        <div className="summary-row">
          <span>Total Price</span>
          <span>₹{grandTotal}</span>
        </div>

        <button className="checkout-btn">Proceed to Checkout</button>
      </div>
    </div>
  );
}

export default Cart;
