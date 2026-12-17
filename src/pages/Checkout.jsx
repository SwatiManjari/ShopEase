import { useState } from "react";
import { useNavigate } from "react-router";

function Checkout() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [submitted, setSubmitted] = useState(false);
  function handleSubmit(e) {
    e.preventDefault();
    if (!name || !email || !address) {
      alert("Please fill in all fields!");
      return;
    }
    navigate("/orderSuccess");
  }
  return (
    <div className="checkout-page">
      <h1 className="checkout-title">Checkout</h1>
      <p className="checkout-description">Complete your order below.</p>
      <form onSubmit={handleSubmit} className="checkout-form">
        <input
          type="text"
          placeholder="Enter your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="email"
          placeholder="Enter your Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="text"
          placeholder="Enter your Address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />
        <button type="submit">Submit</button>
      </form>
      {submitted && (
        <h2 className="success-message">Order Placed Successfully!</h2>
      )}
    </div>
  );
}

export default Checkout;
