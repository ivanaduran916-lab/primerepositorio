import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { cartCount } = useCart();
  const { user, logout } = useAuth();

  const getInitials = (name) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
<Link to="/" className="logo">
          🛒 Ivishop
        </Link>
        <ul className="nav-links">
          <li><Link to="/">Inicio</Link></li>
          <li><Link to="/products">Productos</Link></li>
          <li><Link to="/cart" className="cart-link">
            Carrito <span className="cart-badge">{cartCount}</span>
          </Link></li>
          
          {user ? (
            <li className="user-menu">
              <div className="user-avatar" title={user.name}>
                {getInitials(user.name)}
              </div>
              <button className="btn-logout" onClick={logout}>
                Salir
              </button>
            </li>
          ) : (
            <li><Link to="/auth">Login</Link></li>
          )}
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;