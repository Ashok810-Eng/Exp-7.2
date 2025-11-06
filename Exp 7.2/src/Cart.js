import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeItem, clearCart } from "./features/cartSlice";

function Cart() {
  const dispatch = useDispatch();
  const { items, totalQuantity } = useSelector((state) => state.cart);

  return (
    <div style={{ marginTop: "25px" }}>
      <h2>Shopping Cart ({totalQuantity})</h2>

      {items.length === 0 ? <p>No items in cart</p> : null}

      {items.map((item) => (
        <div key={item.id}>
          {item.name} - ₹{item.price}
          <button
            onClick={() => dispatch(removeItem(item.id))}
            style={{ marginLeft: "10px", color: "red" }}
          >
            Remove
          </button>
        </div>
      ))}

      {items.length > 0 && (
        <button
          onClick={() => dispatch(clearCart())}
          style={{ marginTop: "10px" }}
        >
          Clear Cart
        </button>
      )}
    </div>
  );
}

export default Cart;
