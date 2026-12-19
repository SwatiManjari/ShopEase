# ShopEase

ShopEase is a simple e-commerce web application built with React and Vite. It allows users to browse products, explore categories, manage favourites, add items to a cart, and complete a basic checkout flow.

## Features

- Browse a collection of products.
- View individual product details.
- Search products by name.
- Explore products by category.
- Add products to the shopping cart.
- Increase and decrease product quantities.
- Remove products from the cart.
- Persist cart data using Local Storage.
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
- Docker
- Docker Compose
- Nginx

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
├── Dockerfile
├── Dockerfile.dev
├── compose.yaml
├── compose.dev.yaml
├── .dockerignore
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

The optimized production files are generated in the `dist` directory.

## Docker Setup

ShopEase supports separate Docker configurations for development and production.

### Production Environment

The production setup uses a multi-stage Docker build.

- Node.js builds the React application.
- Nginx serves the optimized production files.
- Docker Compose manages the production container.

**Build the Docker image:**

```bash
docker build -t shopease .
```

**Run using Docker:**

```bash
docker run -d -p 8080:80 --name shopease-container shopease
```

**Or start using Docker Compose:**

```bash
docker compose up -d
```

Access the application at:

```text
http://localhost:8080
```

### Development Environment

The development setup uses Node.js and Vite inside a Docker container.

It supports live code updates through volume mounting and Vite Hot Module Replacement (HMR).

**Build the development image:**

```bash
docker build -f Dockerfile.dev -t shopease-dev .
```

**Run using Docker:**

```bash
docker run -d -p 5173:5173 --name shopease-dev-container shopease-dev
```

**Or start using Docker Compose:**

```bash
docker compose -f compose.dev.yaml up -d
```

Access the development application at:

```text
http://localhost:5173
```

### Docker Compose Commands

**Stop production services:**

```bash
docker compose down
```

**Stop development services:**

```bash
docker compose -f compose.dev.yaml down
```

**View running containers:**

```bash
docker ps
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
- Creating multi-stage Docker builds.
- Containerizing React applications for development and production.
- Using Nginx to serve production builds.
- Managing containers using Docker Compose.
- Using Docker volumes for development workflows.

## Project Status

Completed as a React and Docker learning project. Additional improvements and features may be added in the future.
