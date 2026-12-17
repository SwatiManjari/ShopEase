import products from "../data/products";
import { useState } from "react";

function Categories() {
  const categories = [...new Set(products.map((product) => product.category))];
  const [selectedCategory, setSelectedCategory] = useState("");
  const filteredProducts = selectedCategory
    ? products.filter((product) => product.category === selectedCategory)
    : products;
  return (
    <div>
      <h1>Shop By Category</h1>
      <button onClick={() => setSelectedCategory("")}>All</button>
      {categories.map((category) => {
        return (
          <button key={category} onClick={() => setSelectedCategory(category)}>
            {category}
          </button>
        );
      })}
      {filteredProducts.map((product) => {
        return (
          <div>
            <h1>{product.name}</h1>
            <img src={product.image} />
            <p>{product.price}</p>
            <p>{product.category}</p>
          </div>
        );
      })}
    </div>
  );
}

export default Categories;
