import React, { useState } from "react";
import Navbar from "./Component/Navbar";
import Home from "./Component/Home";
import Cart from "./Component/Cart";
import { Routes, Route } from "react-router-dom";

function App() {
  const [cart, setCart] = useState([]);

  //Add to cart
  const addToCart = (item) => {
    const exist = cart.find((x) => x.id === item.id);

    if (exist) {
      setCart(
        cart.map((x) =>
          x.id === item.id ? { ...x, qty: x.qty + 1 } : x
        )
      );
    } else {
      setCart([...cart, { ...item, qty: 1 }]);
    }
  };

  // Increase
  const iQty = (item) => {
    setCart(
      cart.map((s) =>
        s.id === item.id ? { ...s, qty: s.qty + 1 } : s
      )
    );
  };

  // Decrease (simple)
  const decreaseQty = (item) => {
    const updatedCart = cart.map((x) => {
      if (x.id === item.id) {
        return { ...x, qty: x.qty - 1 };
      }
      return x;
    });

    setCart(updatedCart.filter((x) => x.qty > 0));
  };

  // Remove
  const removeItem = (item) => {
    const updatedCart = cart.filter((x) => x.id !== item.id);
    setCart(updatedCart);
  };

  return (
    <div>
      <Navbar len={cart.length} />

      <Routes>
        <Route path="/" element={<Home addToCart={addToCart} />} />

        <Route
          path="/cart"
          element={
            <Cart
              cart={cart}
              iQty={iQty}
              decreaseQty={decreaseQty}
              removeItem={removeItem}
            />
          }
        />
      </Routes>
    </div>
  );
}

export default App;