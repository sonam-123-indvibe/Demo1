import React from "react";
import { Link } from "react-router-dom";

const Navbar = ({len}) => {
  return (
    <nav>
      <div className="nav_box">

        
        <Link to="/" className="my_shop"> My Shopping </Link>

       
        <Link to="/cart" className="fas fa-cart-plus">  🛒 Cart {len}</Link>

      </div>
    </nav>
  );
};

export default Navbar;