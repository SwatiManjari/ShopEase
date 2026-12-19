function Cart({ cart, increaseQuantity, decreaseQuantity }) {
  if (cart.length === 0) {
    return <h1>Your Cart is Empty!</h1>;
  }

  const cartItem = cart.map((item) => {
    return (
      <div className="cart-item" key={item.id}>
        <h2>{item.name}</h2>
        <img src={item.image} alt={item.name} />
        <div className="cart-item-details">
          <p className="cart-category">{item.category}</p>
          <p className="cart-price">₹{item.price}</p>
        </div>
        <div className="quantity-controls">
          <button onClick={() => decreaseQuantity(item.id)}>-</button>
          <span>{item.quantity}</span>
          <button onClick={() => increaseQuantity(item.id)}>+</button>
        </div>
      </div>
    );
  });

  return (
    <div className="cart-list">
      <h1>Your Shopping Cart</h1>
      {cartItem}
    </div>
  );
}

export default Cart;
