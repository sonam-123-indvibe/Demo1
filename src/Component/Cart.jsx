import React from "react";

const Cart = ({ cart, iQty, decreaseQty, removeItem }) => {

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.qty,
    0
  );
console.log(cart);
  return (
    <div>
      <h2>Cart</h2>

      {cart.length === 0 && <p>Cart is empty</p>}

      {cart.map((item) => (
        <div key={item.id}>
          <p>{item.title}</p>
          <p>₹{item.price}</p>
          <p>{item.image}</p>

          <button onClick={() => decreaseQty(item)}>-</button>
          <span>{item.qty}</span>
          <button onClick={() => iQty(item)}>+</button>

          <button onClick={() => removeItem(item)}>
            Remove
          </button>

          <p>Subtotal: ₹{item.price * item.qty}</p>
          <hr />
        </div>
      ))}

      <h3>Total Price: ₹{totalPrice}</h3>
    </div>
  );
};

export default Cart;