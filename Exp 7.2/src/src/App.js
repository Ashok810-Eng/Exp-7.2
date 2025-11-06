import React from "react";
import ProductList from "./ProductList";
import Cart from "./Cart";

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Redux Toolkit Shopping Cart 🛒</h1>
      <ProductList />
      <Cart />
    </div>
  );
}

export default App;
