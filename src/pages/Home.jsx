import { Link } from "react-router";

function Home() {
  return (
    <div className="home-page">
      <section className="hero-section">
        <p className="hero-label">WELCOME TO SHOPEASE</p>

        <h1>
          Find Your <span>Everyday Essentials</span>
        </h1>

        <p className="hero-description">
          Discover products you'll love, from everyday fashion to electronics
          and lifestyle essentials.
        </p>

        <Link to="/products" className="hero-btn">
          Explore Products
        </Link>
      </section>
      <section className="featured-section">
        <h2>Explore Our Categories</h2>
        <p>Find something for every part of your everyday life.</p>
      </section>
    </div>
  );
}

export default Home;
