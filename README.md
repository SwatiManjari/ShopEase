# ShopEase

ShopEase is a simple e-commerce web application built with React and Vite. It allows users to browse products, explore categories, manage favourites, add items to a cart, and complete a basic checkout flow.

## Features

- Browse a collection of products.
- View individual product details.
- Explore products by category.
- Add products to the shopping cart.
- Add and remove favourite products.
- Complete a checkout form with basic validation.
- Navigate to an order success page after checkout.
- Responsive layout for desktop and mobile devices.

## Tech Stack

- React
- JavaScript (ES6+)
- React Router
- HTML5
- CSS3
- Vite

## Project Structure

```text
ShopEase/
├── public/
│   └── images/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── ProductCard.jsx
│   │   ├── ProductList.jsx
│   │   └── CartItem.jsx
│   ├── context/
│   ├── data/
│   │   └── products.js
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Products.jsx
│   │   ├── ProductDetails.jsx
│   │   ├── Categories.jsx
│   │   ├── Cart.jsx
│   │   ├── Favourites.jsx
│   │   ├── Checkout.jsx
│   │   └── OrderSuccess.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
└── package.json
```

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/SwatiManjari/ShopEase.git
```

### 2. Navigate to the project directory

```bash
cd ShopEase
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal to view the application.

### 5. Build for production

```bash
npm run build
```

## Learning Outcomes

This project helped me practise:

- Building reusable React components.
- Passing and managing props.
- Managing component state with `useState`.
- Rendering lists using `map()`.
- Filtering and finding data using JavaScript array methods.
- Implementing client-side routing.
- Handling controlled form inputs and basic validation.
- Creating responsive layouts using CSS media queries.

## Project Status

Completed as a React learning project. Additional improvements and features may be added in the future.
