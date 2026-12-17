import { useState } from "react";

function Checkout() {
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
    setSubmitted(true);
    console.log(name);
    console.log(email);
    console.log(address);
  }
  return (
    <div>
      <h1>Checkout</h1>
      <p>Complete your order below.</p>
      <form onSubmit={handleSubmit}>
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
      {submitted && <h2>Order Placed Successfully!</h2>}
    </div>
  );
}

export default Checkout;
