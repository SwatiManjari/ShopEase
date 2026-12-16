function Cart({ cart }) {
  if (cart.length === 0) {
    return <h1>Your Cart is Empty!</h1>;
  }

  const cartItem = cart.map((item) => {
    return (
      <div key={item.id}>
        <h2>{item.name}</h2>
        <img src={item.image} alt={item.name} />
        <p>{item.category}</p>
        <p>{item.price}</p>
      </div>
    );
  });

  return <div>{cartItem}</div>;
}

export default Cart;
